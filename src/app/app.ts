import { Component, ElementRef, HostListener, OnDestroy, ViewChild, computed, inject, signal } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from './auth.service';
import { AlexaLogs } from './alexa-logs';
import { LibraryItemType, LibraryStatistics, MusicApiService, MusicRadio, Podcast, PodcastEpisode, QueueItem, RandomPreference, SearchEntity, SearchTrack } from './music-api.service';

type SearchType = 'all' | 'track' | 'artist' | 'album' | 'playlist' | 'genre';
type MainView = 'home' | 'search' | 'artists' | 'albums' | 'album' | 'radios' | 'radio-editor' | 'online-radios' | 'podcasts' | 'podcast' | 'podcast-latest' | 'stats' | 'queue' | 'logs';

interface OnlineRadio {
  id: string;
  name: string;
  country: string;
  category: string;
  logo?: string;
  website?: string;
  streams: Array<{ format: string; url: string }>;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, AlexaLogs],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnDestroy {
  readonly auth = inject(AuthService);
  private readonly api = inject(MusicApiService);
  private readonly updates = inject(SwUpdate);

  @ViewChild('podcastDialog') podcastDialog?: ElementRef<HTMLDialogElement>;
  @ViewChild('webAudio') webAudio?: ElementRef<HTMLAudioElement>;
  readonly browserTrack = signal<QueueItem | null>(null);
  readonly browserUrl = signal('');
  readonly browserLoading = signal(false);
  readonly browserPlaying = signal(false);
  readonly browserPosition = signal(0);
  readonly browserDuration = signal(0);
  readonly browserVolume = signal(1);
  readonly episodeLimit = signal(20);
  readonly latestLimit = signal(30);
  readonly latestUnheardOnly = signal(false);
  readonly updatingEpisode = signal<number | null>(null);
  private browserRequest = 0;
  readonly view = signal<MainView>('home');
  readonly mobileMoreOpen = signal(false);
  readonly queue = signal<QueueItem[]>([]);
  readonly artists = signal<SearchEntity[]>([]);
  readonly albums = signal<SearchEntity[]>([]);
  readonly preferences = signal<Record<string, RandomPreference>>({});
  readonly radios = signal<MusicRadio[]>([]);
  readonly onlineRadios = signal<OnlineRadio[]>([]);
  readonly onlineRadioSearch = signal('');
  readonly onlineRadioFavorites = signal<string[]>(this.readOnlineRadioFavorites());
  readonly onlineRadioFavoritesOnly = signal(false);
  readonly onlineRadiosLoading = signal(false);
  readonly onlineRadiosError = signal('');
  readonly filteredOnlineRadios = computed(() => {
    const query = this.onlineRadioSearch().trim().toLocaleLowerCase('es');
    const favorites = new Set(this.onlineRadioFavorites());
    return this.onlineRadios().filter(radio =>
      (!this.onlineRadioFavoritesOnly() || favorites.has(radio.id)) &&
      (!query || `${radio.name} ${radio.country} ${radio.category}`.toLocaleLowerCase('es').includes(query))
    ).sort((a, b) => Number(favorites.has(b.id)) - Number(favorites.has(a.id)));
  });
  readonly podcasts = signal<Podcast[]>([]);
  readonly podcastsWithFeedErrors = computed(() => this.podcasts().filter(podcast => !!podcast.last_error));
  readonly podcastEpisodes = signal<PodcastEpisode[]>([]);
  readonly podcastUrl = signal('');
  readonly podcastError = signal('');
  readonly podcastLoading = signal(false);
  readonly podcastHasMore = signal(false);
  private podcastRequest = 0;
  private statisticsRequest = 0;
  readonly selectedPodcast = signal<number | null>(null);
  readonly statistics = signal<LibraryStatistics | null>(null);
  readonly statisticsLoading = signal(false);
  readonly statisticsError = signal('');
  readonly radioSearch = signal('');
  readonly radioName = signal('');
  readonly selectedRadioArtists = signal<string[]>([]);
  readonly editingRadioId = signal<number | null>(null);
  readonly savingRadio = signal(false);
  readonly selectedArtist = signal<SearchEntity | null>(null);
  readonly selectedAlbum = signal<SearchEntity | null>(null);
  readonly artistTracks = signal<SearchTrack[]>([]);
  readonly albumTracks = signal<SearchTrack[]>([]);
  readonly collectionTracksLoading = signal(false);
  readonly showAllArtistTracks = signal(false);
  readonly libraryQuery = signal('');
  readonly artistsLoading = signal(false);
  readonly albumsLoading = signal(false);
  readonly radiosLoading = signal(false);
  readonly skeletonCards = [1, 2, 3, 4, 5, 6];
  readonly pendingCount = signal(0);
  readonly loadingQueue = signal(false);
  readonly syncingLibrary = signal(false);
  readonly booting = signal(true);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly notice = signal('');
  readonly linked = signal(false);
  readonly pairCode = signal('');
  readonly pairLoading = signal(false);
  readonly query = signal('');
  readonly searchType = signal<SearchType>('all');
  readonly searchTracks = signal<SearchTrack[]>([]);
  readonly searchEntities = signal<SearchEntity[]>([]);
  readonly openActionMenuId = signal<string | null>(null);
  readonly searchLoading = signal(false);
  readonly searchMore = signal(false);
  readonly searchTotal = signal(0);
  readonly searchOffset = signal(0);
  readonly latestEpisodes = computed(() => this.podcastEpisodes().filter(episode => !this.latestUnheardOnly() || !this.isListened(episode)));
  readonly searching = computed(() => this.view() === 'search');
  readonly editableQueue = computed(() => this.queue().filter(item => !item.locked));
  readonly nowPlaying = computed(() => this.queue().reduce<QueueItem | null>((latest, item) => {
    return item.locked && (!latest || item.index > latest.index) ? item : latest;
  }, null));

  private dragIndex: number | null = null;
  private searchTimer: ReturnType<typeof setTimeout> | undefined;
  private librarySearchTimer: ReturnType<typeof setTimeout> | undefined;
  private searchRequestId = 0;
  private artistsRequestId = 0;
  private albumsRequestId = 0;
  private authUnsubscribe?: () => void;
  private updateSubscription?: Subscription;
  private queueRefreshTimer: ReturnType<typeof setInterval>;
  private queueRefreshInFlight = false;

  constructor() {
    history.scrollRestoration = 'manual';
    this.watchForAppUpdates();
    this.queueRefreshTimer = setInterval(() => {
      if (this.view() === 'queue' && this.auth.user() && this.linked() && !document.hidden) {
        void this.refreshQueueSilently();
      }
    }, 5000);
    this.authUnsubscribe = this.auth.listen(user => {
      this.booting.set(false);
      if (user) void this.loadDashboard().then(() => { if (this.linked()) void this.restoreRoute(); });
      else {
        this.browserRequest++;
        this.webAudio?.nativeElement.pause();
        this.browserTrack.set(null);
        this.browserUrl.set('');
        this.queue.set([]);
        this.artists.set([]);
        this.albums.set([]);
        this.preferences.set({});
        this.radios.set([]);
        this.podcasts.set([]);
        this.podcastEpisodes.set([]);
        this.statistics.set(null);
        this.selectedArtist.set(null);
        this.linked.set(false);
        this.booting.set(false);
      }
    });
  }

  private setRoute(path: string): void {
    this.mobileMoreOpen.set(false);
    if (location.hash !== '#/' + path) history.pushState(null, '', '#/' + path);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  toggleMobileMore(): void {
    this.mobileMoreOpen.update(open => !open);
  }

  @HostListener('window:popstate')
  onHistoryChange(): void {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (this.auth.user() && this.linked()) void this.restoreRoute();
  }

  private async restoreRoute(): Promise<void> {
    const route = location.hash;
    const [page, rawId] = route.replace(/^#\/?/, '').split('/');
    const id = rawId ? decodeURIComponent(rawId) : '';
    try {
      switch (page) {
        case 'buscar': this.openSearch(); break;
        case 'artistas':
        case 'albumes':
          if (id) {
            const type = page === 'artistas' ? 'artist' : 'album';
            const tracks = await this.api.getCollectionTracks(type, id);
            if (location.hash !== route) return;
            const track = tracks[0];
            if (!track) { this.error.set('No se encuentra esta colección.'); this.view.set(page === 'artistas' ? 'artists' : 'albums'); break; }
            const entity: SearchEntity = { id, name: type === 'artist' ? (track.artist || 'Artista') : (track.album || 'Álbum'), artist: track.artist, artwork_url: track.artwork_url };
            if (type === 'artist') await this.openAlbums(entity); else await this.openAlbum(entity);
          } else if (page === 'artistas') await this.openArtists(); else await this.openAlbums();
          break;
        case 'podcasts':
          if (id === 'recientes') await this.openPodcastLatest();
          else if (/^\d+$/.test(id)) { this.selectedPodcast.set(Number(id)); this.view.set('podcast'); await this.loadPodcastEpisodes(); }
          else await this.openPodcasts();
          break;
        case 'emisoras-online': await this.openOnlineRadios(); break;
        case 'radios':
          if (id === 'crear') await this.openRadioEditor();
          else if (/^\d+$/.test(id)) {
            await this.loadRadios();
            const radio = this.radios().find(item => String(item.id) === id);
            if (radio) await this.openRadioEditor(radio);
            else { this.error.set('No se encuentra esa radio.'); await this.openRadios(); }
          } else await this.openRadios();
          break;
        case 'estadisticas': await this.openStatistics(); break;
        case 'logs': this.openLogs(); break;
        case 'cola': this.openQueue(); break;
        default: this.openHome();
      }
    } catch (error) { this.error.set(this.apiMessage(error)); }
  }

  ngOnDestroy(): void {
    this.authUnsubscribe?.();
    this.updateSubscription?.unsubscribe();
    clearInterval(this.queueRefreshTimer);
    if (this.searchTimer) clearTimeout(this.searchTimer);
    if (this.librarySearchTimer) clearTimeout(this.librarySearchTimer);
    this.clearMediaSession();
  }

  @HostListener('document:visibilitychange')
  onVisibilityChange(): void {
    if (document.visibilityState === 'visible') this.checkForAppUpdate();
  }

  private watchForAppUpdates(): void {
    if (!this.updates.isEnabled) return;
    this.updateSubscription = this.updates.versionUpdates.subscribe(event => {
      if (event.type === 'VERSION_READY') window.location.reload();
    });
    this.checkForAppUpdate();
  }

  private checkForAppUpdate(): void {
    if (!this.updates.isEnabled || !('serviceWorker' in navigator)) return;
    void navigator.serviceWorker.ready
      .then(() => this.updates.checkForUpdate())
      .catch(() => undefined);
  }

  @HostListener('document:keydown', ['$event'])
  onGlobalKeydown(event: KeyboardEvent): void {
    if (this.podcastDialog?.nativeElement.open) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && this.auth.user()) {
      event.preventDefault();
      this.openSearch();
      window.setTimeout(() => document.querySelector<HTMLInputElement>('.search-box input')?.focus(), 0);
    }
    if (event.key === 'Escape' && this.openActionMenuId()) {
      this.openActionMenuId.set(null);
      return;
    }
    if (event.key === 'Escape' && this.searching()) this.openQueue();
  }

  toggleActionMenu(trackId: string): void {
    this.openActionMenuId.update(current => current === trackId ? null : trackId);
  }

  closeActionMenu(): void { this.openActionMenuId.set(null); }

  entityMenuKey(type: 'artist' | 'album', id: string | undefined): string { return `${type}:${id ?? ''}`; }

  toggleEntityRandom(type: 'artist' | 'album', entity: SearchEntity, field: 'exclude_group_random' | 'exclude_random'): void {
    void this.toggleRandomPreference(type, entity.id, field);
    this.closeActionMenu();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!(event.target instanceof Element) || !event.target.closest('.track-menu-wrap')) this.closeActionMenu();
  }

  async signInWithGoogle(): Promise<void> {
    this.error.set('');
    this.busy.set(true);
    try {
      await this.auth.signInWithGoogle();
    } catch (error) {
      this.error.set(this.auth.message(error));
    } finally {
      this.busy.set(false);
    }
  }

  async signOut(): Promise<void> {
    await this.auth.signOut();
  }

  async loadDashboard(): Promise<void> {
    this.error.set('');
    this.loadingQueue.set(true);
    try {
      const pair = await this.api.getPairStatus();
      this.linked.set(pair.linked);
      if (!pair.linked) {
        this.queue.set([]);
        this.pendingCount.set(0);
        this.view.set('queue');
        return;
      }
      const [queue, preferences] = await Promise.all([
        this.api.getQueue(), this.api.getRandomPreferences(),
      ]);
      this.queue.set(queue.items ?? []);
      this.preferences.set(Object.fromEntries(preferences.map(item => [`${item.type}:${item.id}`, item])));
      this.pendingCount.set(queue.pending_count ?? queue.items?.filter(item => !item.locked).length ?? 0);
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.loadingQueue.set(false);
    }
  }

  async syncLibrary(): Promise<void> {
    if (this.syncingLibrary()) return;
    this.syncingLibrary.set(true);
    this.error.set('');
    try {
      const result = await this.api.syncLibrary();
      if (this.view() === 'artists') await this.loadArtists(this.libraryQuery());
      else if (this.view() === 'albums') await this.loadAlbums(this.selectedArtist()?.id ?? '', this.libraryQuery());
      else if (this.view() === 'home') {
        await Promise.all([this.loadArtists(''), this.loadAlbums('', '')]);
      } else if (this.view() === 'search' && this.query().trim().length >= 2) {
        this.searchRequestId++;
        this.searchLoading.set(false);
        this.searchOffset.set(0);
        await this.search();
      }
      const { tracks, artists, albums, playlists } = result.counts;
      this.notice.set(`Biblioteca sincronizada: ${tracks} canciones, ${albums} álbumes, ${artists} artistas y ${playlists} playlists`);
      window.setTimeout(() => this.notice.set(''), 6000);
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.syncingLibrary.set(false);
    }
  }

  openQueue(): void {
    this.setRoute('cola');
    this.view.set('queue');
    this.error.set('');
    if (this.linked()) void this.refreshQueueSilently();
  }
  openSearch(): void { this.setRoute('buscar'); this.view.set('search'); this.error.set(''); }
  openLogs(): void { this.setRoute('logs'); this.view.set('logs'); this.error.set(''); }

  async openStatistics(): Promise<void> {
    this.setRoute('estadisticas');
    this.view.set('stats');
    this.error.set('');
    await this.loadStatistics();
  }

  private async loadStatistics(): Promise<void> {
    const request = ++this.statisticsRequest;
    this.statisticsLoading.set(true);
    this.statisticsError.set('');
    try {
      const result = await this.api.getLibraryStatistics();
      if (request === this.statisticsRequest) this.statistics.set(result);
    } catch (error) {
      if (request === this.statisticsRequest) this.statisticsError.set(this.apiMessage(error));
    } finally {
      if (request === this.statisticsRequest) this.statisticsLoading.set(false);
    }
  }

  openHome(): void { this.setRoute('inicio'); this.view.set('home'); this.selectedArtist.set(null); this.selectedAlbum.set(null); this.error.set(''); void this.loadArtists(''); void this.loadAlbums('', ''); }

  async openArtists(): Promise<void> {
    this.setRoute('artistas');
    this.libraryQuery.set('');
    this.view.set('artists');
    this.selectedArtist.set(null);
    this.selectedAlbum.set(null);
    await this.loadArtists('');
  }

  async openAlbums(artist: SearchEntity | null = null): Promise<void> {
    this.setRoute(artist?.id ? 'artistas/' + encodeURIComponent(artist.id) : 'albumes');
    this.libraryQuery.set('');
    this.selectedArtist.set(artist);
    this.selectedAlbum.set(null);
    this.showAllArtistTracks.set(false);
    this.view.set('albums');
    if (artist?.id) {
      this.artistTracks.set([]);
      this.collectionTracksLoading.set(true);
      const [_, tracks] = await Promise.all([
        this.loadAlbums(artist.id, ''),
        this.api.getCollectionTracks('artist', artist.id).catch(error => {
          this.error.set(this.apiMessage(error));
          return [];
        }),
      ]);
      this.artistTracks.set(tracks);
      this.collectionTracksLoading.set(false);
    } else {
      this.artistTracks.set([]);
      await this.loadAlbums('', '');
    }
  }

  async openAlbum(album: SearchEntity): Promise<void> {
    if (!album.id) return;
    this.setRoute('albumes/' + encodeURIComponent(album.id));
    this.selectedAlbum.set(album);
    this.albumTracks.set([]);
    this.view.set('album');
    this.collectionTracksLoading.set(true);
    try { this.albumTracks.set(await this.api.getCollectionTracks('album', album.id)); }
    catch (error) { this.error.set(this.apiMessage(error)); }
    finally { this.collectionTracksLoading.set(false); }
  }

  backToAlbums(): void { void this.openAlbums(this.selectedArtist()); }

  toggleAllArtistTracks(): void { this.showAllArtistTracks.update(value => !value); }

  async filterLibrary(value: string, immediate = false): Promise<void> {
    this.libraryQuery.set(value);
    if (this.librarySearchTimer) clearTimeout(this.librarySearchTimer);
    if (immediate) {
      if (this.view() === 'artists') await this.loadArtists(value);
      else if (this.view() === 'albums') await this.loadAlbums(this.selectedArtist()?.id ?? '', value);
      return;
    }
    this.librarySearchTimer = setTimeout(() => {
      if (this.view() === 'artists') void this.loadArtists(value);
      else if (this.view() === 'albums') void this.loadAlbums(this.selectedArtist()?.id ?? '', value);
    }, 220);
  }

  async playArtist(artist: SearchEntity): Promise<void> {
    if (!artist.id) return;
    this.closeActionMenu();
    await this.replaceCollection(() => this.api.replaceArtist(artist.id!), `La cola se ha sustituido por ${artist.name}`);
  }

  async addArtistNext(artist: SearchEntity): Promise<void> {
    if (!artist.id) return;
    await this.updateEntityQueue(() => this.api.addArtist(artist.id!, this.firstEditableQueueIndex()), `Se ha añadido ${artist.name} a continuación`);
  }

  async addArtistLast(artist: SearchEntity): Promise<void> {
    if (!artist.id) return;
    await this.updateEntityQueue(() => this.api.addArtist(artist.id!), `Se ha añadido ${artist.name} al final de la cola`);
  }

  async playRandomGroup(): Promise<void> {
    await this.addCollection(async () => {
      const result = await this.api.addRandomGroup();
      return `Grupo aleatorio: ${result.artist} preparado para Alexa`;
    }, 'Grupo aleatorio preparado para Alexa');
  }

  async toggleRandomPreference(type: LibraryItemType, id: string | undefined, field: 'exclude_group_random' | 'exclude_random'): Promise<void> {
    if (!id) return;
    const key = `${type}:${id}`;
    const current = this.preferences()[key] ?? { type, id, exclude_group_random: false, exclude_random: false };
    const updated = { ...current, [field]: !current[field] };
    this.preferences.update(items => ({ ...items, [key]: updated }));
    try {
      const saved = await this.api.saveRandomPreference(updated);
      this.preferences.update(items => ({ ...items, [key]: saved }));
    } catch (error) {
      this.preferences.update(items => ({ ...items, [key]: current }));
      this.error.set(this.apiMessage(error));
    }
  }

  isExcluded(type: LibraryItemType, id: string | undefined, field: 'exclude_group_random' | 'exclude_random'): boolean {
    return id ? Boolean(this.preferences()[`${type}:${id}`]?.[field]) : false;
  }

  async openPodcasts(): Promise<void> {
    this.setRoute('podcasts');
    this.view.set('podcasts');
    this.selectedPodcast.set(null);
    await this.loadPodcasts();
  }
  async openPodcastLatest(): Promise<void> {
    this.setRoute('podcasts/recientes');
    this.view.set('podcast-latest');
    this.selectedPodcast.set(null);
    await this.loadPodcastEpisodes();
  }

  isListened(episode: PodcastEpisode): boolean { return Number(episode.listened) === 1; }

  podcastForEpisode(episode: PodcastEpisode): Podcast | undefined {
    return this.podcasts().find(podcast => Number(podcast.id) === Number(episode.podcast_id));
  }

  async setEpisodeListened(id: number, listened: boolean): Promise<void> {
    this.updatingEpisode.set(id);
    try {
      await this.api.setPodcastListened(id, listened);
      this.podcastEpisodes.update(items => items.map(item => Number(item.id) === id ? { ...item, listened } : item));
    } catch (error) { this.error.set(this.apiMessage(error)); }
    finally { this.updatingEpisode.set(null); }
  }

  async browserEnded(): Promise<void> {
    const track = this.browserTrack();
    const id = track?.track_id;
    if (id?.startsWith('podcast:')) {
      const episodeId = Number(id.slice(8));
      if (episodeId > 0) await this.setEpisodeListened(episodeId, true);
    }
    if (this.browserTrack() === track) await this.browserNext();
  }

  private async loadPodcasts(): Promise<void> {
    const request = ++this.podcastRequest;
    this.podcastLoading.set(true);
    try { const result = await this.api.getPodcasts(); if (request === this.podcastRequest) this.podcasts.set(result.items); }
    catch (error) { if (request === this.podcastRequest) this.error.set(this.apiMessage(error)); }
    finally { if (request === this.podcastRequest) this.podcastLoading.set(false); }
  }
  async loadPodcastEpisodes(more = false): Promise<void> {
    const request = ++this.podcastRequest;
    if (!more) this.podcastEpisodes.set([]);
    this.podcastLoading.set(true);
    try {
      const result = await this.api.getPodcasts(this.selectedPodcast() ?? undefined, more ? this.podcastEpisodes().length : 0, true);
      if (request !== this.podcastRequest) return;
      this.podcasts.set(result.items);
      this.podcastEpisodes.update(items => more ? [...items, ...(result.episodes ?? [])] : (result.episodes ?? []));
      this.podcastHasMore.set(!!result.has_more);
    } catch (error) { if (request === this.podcastRequest) this.error.set(this.apiMessage(error)); }
    finally { if (request === this.podcastRequest) this.podcastLoading.set(false); }
  }
  openPodcastDialog(): void {
    this.podcastError.set('');
    this.podcastDialog?.nativeElement.showModal();
  }

  closePodcastDialog(): void {
    if (!this.busy()) this.podcastDialog?.nativeElement.close();
  }

  async addPodcast(): Promise<void> {
    const url = this.podcastUrl().trim(); if (!url || this.busy()) return;
    this.busy.set(true); this.podcastError.set('');
    try {
      await this.api.addPodcast(url);
      this.podcastUrl.set('');
      this.podcastDialog?.nativeElement.close();
      await this.loadPodcasts();
      this.notice.set('Podcast añadido.');
    } catch (error) { this.podcastError.set(this.apiMessage(error)); }
    finally { this.busy.set(false); }
  }
  async deletePodcast(podcast: Podcast): Promise<void> {
    if (!window.confirm(`¿Eliminar «${podcast.title}»? Sus episodios dejarán de estar disponibles en la cola de Alexa.`)) return;
    this.busy.set(true); this.error.set('');
    try { await this.api.deletePodcast(podcast.id); this.selectedPodcast.set(null); await this.loadPodcasts(); }
    catch (error) { this.error.set(this.apiMessage(error)); }
    finally { this.busy.set(false); }
  }
  async togglePodcast(podcast: Podcast): Promise<void> {
    this.setRoute('podcasts/' + podcast.id);
    this.selectedPodcast.set(Number(podcast.id));
    this.view.set('podcast');
    await this.loadPodcastEpisodes();
  }

  episodesFor(podcast: Podcast): PodcastEpisode[] {
    return this.podcastEpisodes().filter(episode => Number(episode.podcast_id) === Number(podcast.id));
  }

  podcastDate(value: string | null): string {
    if (!value) return 'Fecha desconocida';
    const date = new Date(value.replace(' ', 'T') + (value.includes('T') ? '' : 'Z'));
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  podcastDuration(value?: number | string | null): string {
    const seconds = Number(value);
    if (!Number.isFinite(seconds) || seconds <= 0) return 'Duración no disponible';
    if (seconds < 60) return `${Math.floor(seconds)} s`;
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    return hours ? `${hours} h ${minutes % 60} min` : `${minutes} min`;
  }

  async playInBrowser(item: QueueItem): Promise<void> {
    const request = ++this.browserRequest;
    this.browserLoading.set(true);
    try {
      const audio = await this.api.getQueueAudio(item.track_id);
      if (request !== this.browserRequest) return;
      this.browserTrack.set(item);
      this.updateMediaSession(item);
      this.browserPosition.set(0);
      this.browserDuration.set(0);
      this.browserUrl.set(audio.url);
      const player = this.webAudio?.nativeElement;
      if (player) {
        player.src = audio.url;
        await player.play();
      }
    } catch {
      if (request === this.browserRequest) this.error.set('No se pudo reproducir el audio en este navegador. Comprueba la disponibilidad del archivo.');
    } finally {
      if (request === this.browserRequest) this.browserLoading.set(false);
    }
  }

  private updateMediaSession(item: QueueItem): void {
    if (!('mediaSession' in navigator) || !('MediaMetadata' in window)) return;

    const episodeId = item.track_id.startsWith('podcast:') ? Number(item.track_id.slice(8)) : null;
    const episode = episodeId ? this.podcastEpisodes().find(candidate => Number(candidate.id) === episodeId) : undefined;
    const podcast = episode ? this.podcastForEpisode(episode) : undefined;
    const title = episode?.title || item.title || 'Reproduciendo';
    const artist = episode ? (podcast?.title || item.artist || 'Podcast') : (item.artist || 'Artista desconocido');
    const album = episode ? podcast?.title : (item.album || undefined);
    const artworkUrl = episode?.artwork_url || item.artwork_url;
    const artwork = artworkUrl ? [{ src: artworkUrl, sizes: '512x512', type: this.artworkMimeType(artworkUrl) }] : [];

    navigator.mediaSession.metadata = new MediaMetadata({ title, artist, album, artwork });
    this.setMediaSessionAction('play', () => { void this.toggleBrowserPlayback(); });
    this.setMediaSessionAction('pause', () => this.webAudio?.nativeElement.pause());
    this.setMediaSessionAction('nexttrack', () => { void this.browserNext(); });
  }

  private artworkMimeType(url: string): string {
    const path = url.split(/[?#]/, 1)[0].toLowerCase();
    if (path.endsWith('.png')) return 'image/png';
    if (path.endsWith('.webp')) return 'image/webp';
    if (path.endsWith('.avif')) return 'image/avif';
    return 'image/jpeg';
  }

  private clearMediaSession(): void {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = null;
    for (const action of ['play', 'pause', 'nexttrack'] as MediaSessionAction[]) {
      this.setMediaSessionAction(action, null);
    }
  }

  private setMediaSessionAction(action: MediaSessionAction, handler: MediaSessionActionHandler | null): void {
    try { navigator.mediaSession.setActionHandler(action, handler); } catch { /* Action is not supported by this browser. */ }
  }

  async playPodcastInBrowser(episode: PodcastEpisode): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    try {
      await this.api.addPodcastEpisode(episode.id);
      await this.loadQueueOnly();
      const item = [...this.queue()].reverse().find(candidate => candidate.track_id === `podcast:${episode.id}`);
      if (item) await this.playInBrowser(item);
    } catch { this.error.set('No se pudo añadir el episodio a la cola.'); }
    finally { this.busy.set(false); }
  }

  async toggleBrowserPlayback(): Promise<void> {
    const player = this.webAudio?.nativeElement;
    if (!player) return;
    if (!this.browserTrack()) {
      const first = this.editableQueue()[0] || this.queue()[0];
      if (first) await this.playInBrowser(first);
    } else if (player.paused) {
      try { await player.play(); } catch { this.browserAudioError(); }
    } else player.pause();
  }

  updateBrowserTime(): void {
    const player = this.webAudio?.nativeElement;
    if (!player) return;
    this.browserPosition.set(Number.isFinite(player.currentTime) ? player.currentTime : 0);
    this.browserDuration.set(Number.isFinite(player.duration) ? player.duration : 0);
  }

  seekBrowser(event: Event): void {
    const player = this.webAudio?.nativeElement;
    if (player) player.currentTime = Number((event.target as HTMLInputElement).value);
    this.updateBrowserTime();
  }

  setBrowserVolume(event: Event): void {
    const volume = Number((event.target as HTMLInputElement).value);
    this.browserVolume.set(volume);
    if (this.webAudio) this.webAudio.nativeElement.volume = volume;
  }

  browserTime(seconds: number): string {
    const whole = Math.max(0, Math.floor(seconds));
    const hours = Math.floor(whole / 3600);
    const minutes = Math.floor(whole / 60) % 60;
    const remaining = String(whole % 60).padStart(2, '0');
    return hours ? `${hours}:${String(minutes).padStart(2, '0')}:${remaining}` : `${minutes}:${remaining}`;
  }

  browserAudioError(): void {
    if (this.browserTrack()) this.error.set('No se pudo cargar el audio. El proveedor puede no permitir la reproducción en este navegador.');
  }

  async browserNext(): Promise<void> {
    const current = this.browserTrack();
    if (!current) return;
    try {
      await this.loadQueueOnly();
      const items = this.queue();
      const index = items.findIndex(item => item.index === current.index && item.track_id === current.track_id);
      if (index >= 0 && items[index + 1]) await this.playInBrowser(items[index + 1]);
    } catch { this.error.set('No se pudo actualizar la cola para reproducir el siguiente audio.'); }
  }

  async queuePodcastEpisode(episode: PodcastEpisode): Promise<void> {
    await this.updateEntityQueue(() => this.api.addPodcastEpisode(episode.id), `«${episode.title}» añadido a la cola`);
  }

  async queueLatestPodcastEpisodes(podcastId?: number): Promise<void> {
    if (this.busy()) return;
    await this.updateEntityQueue(async () => {
      const result = await this.api.getPodcasts(podcastId, 0, true);
      const episodes = result.episodes ?? [];
      if (!episodes.length) throw new Error('No hay episodios disponibles para añadir.');
      await this.api.addPodcastEpisodes(episodes.map(episode => Number(episode.id)));
    }, podcastId ? 'Los últimos 30 episodios del programa se han añadido a la cola' : 'Los últimos 30 episodios de tus podcasts se han añadido a la cola');
  }

  async openRadios(): Promise<void> {
    this.setRoute('radios');
    this.view.set('radios');
    this.radioSearch.set('');
    this.startNewRadio();
    await this.loadRadios();
  }

  async openRadioEditor(radio?: MusicRadio): Promise<void> {
    this.setRoute(radio ? `radios/${radio.id}` : 'radios/crear');
    this.view.set('radio-editor');
    this.radioSearch.set('');
    if (radio) this.setRadioForEditing(radio);
    else this.startNewRadio();
    await this.loadArtists('');
  }

  async openOnlineRadios(): Promise<void> {
    this.setRoute('emisoras-online');
    this.view.set('online-radios');
    await this.loadOnlineRadios();
  }

  private async loadOnlineRadios(): Promise<void> {
    if (this.onlineRadios().length || this.onlineRadiosLoading()) return;
    this.onlineRadiosLoading.set(true);
    this.onlineRadiosError.set('');
    try {
      const data = await this.api.getOnlineRadioCatalog();
      const radios: OnlineRadio[] = [];
      for (const country of data.countries ?? []) {
        for (const ambit of country.ambits ?? []) {
          for (const channel of ambit.channels ?? []) {
            const streams = (channel.options ?? []).filter(option => option.url && /^https?:\/\//i.test(option.url)).map(option => ({ format: option.format || '', url: option.url! }));
            if (!channel.name || !streams.length) continue;
            const id = `${country.name ?? ''}|${ambit.name ?? ''}|${channel.name}|${streams[0].url}`;
            radios.push({ id, name: channel.name, country: country.name ?? '', category: ambit.name ?? '', logo: channel.logo, website: channel.web, streams });
          }
        }
      }
      this.onlineRadios.set(radios);
    } catch {
      this.onlineRadiosError.set('No se pudo cargar el catálogo de radios. Comprueba la conexión e inténtalo de nuevo.');
    } finally { this.onlineRadiosLoading.set(false); }
  }

  retryOnlineRadios(): void {
    this.onlineRadios.set([]);
    void this.loadOnlineRadios();
  }

  private readOnlineRadioFavorites(): string[] {
    try { return JSON.parse(localStorage.getItem('ritmo-online-radio-favorites') || '[]') as string[]; }
    catch { return []; }
  }

  isOnlineRadioFavorite(radio: OnlineRadio): boolean { return this.onlineRadioFavorites().includes(radio.id); }

  toggleOnlineRadioFavorite(radio: OnlineRadio): void {
    const next = this.isOnlineRadioFavorite(radio)
      ? this.onlineRadioFavorites().filter(id => id !== radio.id)
      : [...this.onlineRadioFavorites(), radio.id];
    this.onlineRadioFavorites.set(next);
    try { localStorage.setItem('ritmo-online-radio-favorites', JSON.stringify(next)); }
    catch { this.notice.set('No se pudieron guardar los favoritos en este navegador.'); }
  }

  async playOnlineRadio(radio: OnlineRadio): Promise<void> {
    const player = this.webAudio?.nativeElement;
    if (!player) return;
    if (this.browserTrack()?.track_id === `online-radio:${radio.id}` && !player.paused) {
      player.pause();
      return;
    }
    const request = ++this.browserRequest;
    const preferred = [...radio.streams].sort((a, b) => this.radioFormatRank(a.format) - this.radioFormatRank(b.format));
    const stream = preferred[0];
    if (!stream) return;
    this.browserLoading.set(true);
    this.browserPosition.set(0);
    this.browserDuration.set(0);
    const item: QueueItem = {
      index: -1,
      track_id: `online-radio:${radio.id}`,
      locked: true,
      title: radio.name,
      artist: `${radio.category} · ${radio.country}`,
      artwork_url: radio.logo,
    };
    this.browserTrack.set(item);
    this.updateMediaSession(item);
    this.browserUrl.set(stream.url);
    player.src = stream.url;
    try { await player.play(); }
    catch { if (request === this.browserRequest) this.browserAudioError(); }
    finally { if (request === this.browserRequest) this.browserLoading.set(false); }
  }

  private radioFormatRank(format: string): number {
    const value = format.toLowerCase();
    if (value === 'mp3') return 0;
    if (value === 'aac' || value === 'm4a') return 1;
    if (value === 'stream') return 2;
    if (value === 'm3u8' || value === 'hls') return 3;
    return 4;
  }

  private async loadRadios(): Promise<void> {
    this.radiosLoading.set(true);
    try { this.radios.set(await this.api.getRadios()); }
    catch (error) { this.error.set(this.apiMessage(error)); }
    finally { this.radiosLoading.set(false); }
  }

  async filterRadioArtists(value: string): Promise<void> {
    this.radioSearch.set(value);
    await this.loadArtists(value);
  }

  searchRadioArtistsOnEnter(event: Event): void {
    event.preventDefault();
    void this.filterRadioArtists(this.radioSearch());
  }

  startNewRadio(): void {
    this.editingRadioId.set(null);
    this.radioName.set('');
    this.selectedRadioArtists.set([]);
  }

  private setRadioForEditing(radio: MusicRadio): void {
    this.editingRadioId.set(radio.id);
    this.radioName.set(radio.name);
    this.selectedRadioArtists.set([...radio.artist_ids]);
  }

  editRadio(radio: MusicRadio): void { void this.openRadioEditor(radio); }

  cancelRadioEditor(): void {
    this.startNewRadio();
    this.setRoute('radios');
    this.view.set('radios');
    this.error.set('');
  }

  toggleRadioArtist(id: string | undefined): void {
    if (!id) return;
    this.selectedRadioArtists.update(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]);
  }

  async saveRadio(): Promise<void> {
    const name = this.radioName().trim();
    const artist_ids = this.selectedRadioArtists();
    if (!name || !artist_ids.length) {
      this.error.set('Escribe un nombre y selecciona al menos un artista.');
      return;
    }
    this.savingRadio.set(true);
    this.error.set('');
    try {
      await this.api.saveRadio({ name, artist_ids, ...(this.editingRadioId() ? { radio_id: this.editingRadioId()! } : {}) });
      await this.loadRadios();
      this.notice.set(`Radio «${name}» guardada.`);
      window.setTimeout(() => this.notice.set(''), 5000);
      this.startNewRadio();
      this.setRoute('radios');
      this.view.set('radios');
    } catch (error) { this.error.set(this.apiMessage(error)); }
    finally { this.savingRadio.set(false); }
  }

  async deleteRadio(radio: MusicRadio): Promise<void> {
    this.busy.set(true);
    try {
      await this.api.deleteRadio(radio.id);
      this.radios.update(items => items.filter(item => item.id !== radio.id));
      if (this.editingRadioId() === radio.id) this.startNewRadio();
    } catch (error) { this.error.set(this.apiMessage(error)); }
    finally { this.busy.set(false); }
  }

  async playRadio(radio: MusicRadio): Promise<void> {
    await this.replaceCollection(() => this.api.replaceRadio(radio.id), `La cola se ha sustituido por la radio «${radio.name}»`);
  }

  async playAlbum(album: SearchEntity): Promise<void> {
    if (!album.id) return;
    this.closeActionMenu();
    await this.replaceCollection(() => this.api.replaceAlbum(album.id!), `La cola se ha sustituido por «${album.name}»`);
  }

  async addAlbumNext(album: SearchEntity): Promise<void> {
    if (!album.id) return;
    await this.updateEntityQueue(() => this.api.addAlbum(album.id!, this.firstEditableQueueIndex()), `Se ha añadido «${album.name}» a continuación`);
  }

  async addAlbumLast(album: SearchEntity): Promise<void> {
    if (!album.id) return;
    await this.updateEntityQueue(() => this.api.addAlbum(album.id!), `Se ha añadido «${album.name}» al final de la cola`);
  }

  async addAlbumTracks(album: SearchEntity): Promise<void> {
    if (!album.id) return;
    await this.addCollection(() => this.api.addAlbum(album.id!), `Álbum «${album.name}» añadido a la cola`);
  }

  async playEntity(entity: SearchEntity): Promise<void> {
    if (this.searchType() === 'artist') return this.playArtist(entity);
    if (this.searchType() === 'album') return this.playAlbum(entity);
    this.showEntityTracks(entity);
  }

  async playTrack(track: SearchTrack): Promise<void> {
    await this.addTrack(track);
    if (!this.error()) this.notice.set(`«${track.title}» añadida a la cola de Alexa`);
  }

  async addTrackNext(track: SearchTrack): Promise<void> {
    await this.updateTrackQueue([track.id], this.firstEditableQueueIndex(), `«${track.title}» añadida a continuación`);
  }

  async addTrackLast(track: SearchTrack): Promise<void> {
    await this.updateTrackQueue([track.id], undefined, `«${track.title}» añadida al final de la cola`);
  }

  async replaceQueueWithTrack(track: SearchTrack): Promise<void> {
    await this.updateTrackQueue([track.id], undefined, `La cola se ha sustituido por «${track.title}»`, true);
  }

  async openTrackArtist(track: SearchTrack): Promise<void> {
    if (!track.artist_id) return;
    this.closeActionMenu();
    await this.openAlbums({ id: track.artist_id, name: track.artist || 'Artista' });
  }

  async openTrackAlbum(track: SearchTrack): Promise<void> {
    if (!track.album_id) return;
    this.closeActionMenu();
    await this.openAlbum({ id: track.album_id, name: track.album || 'Álbum', artist: track.artist, artist_id: track.artist_id });
  }

  async playAllSearchResults(): Promise<void> { await this.addTracks(this.searchTracks().map(track => track.id)); }

  private async loadArtists(q = this.libraryQuery()): Promise<void> {
    const requestId = ++this.artistsRequestId;
    this.artistsLoading.set(true);
    try {
      const response = await this.api.getArtists(q, 60);
      if (requestId === this.artistsRequestId) this.artists.set(response.items ?? []);
    } catch (error) { if (requestId === this.artistsRequestId) this.error.set(this.apiMessage(error)); }
    finally { if (requestId === this.artistsRequestId) this.artistsLoading.set(false); }
  }

  private async loadAlbums(artistId = this.selectedArtist()?.id ?? '', q = this.libraryQuery()): Promise<void> {
    const requestId = ++this.albumsRequestId;
    this.albumsLoading.set(true);
    try {
      const response = await this.api.getAlbums(q, artistId, 60);
      if (requestId === this.albumsRequestId) this.albums.set(response.items ?? []);
    } catch (error) { if (requestId === this.albumsRequestId) this.error.set(this.apiMessage(error)); }
    finally { if (requestId === this.albumsRequestId) this.albumsLoading.set(false); }
  }

  private async replaceCollection(action: () => Promise<void>, message: string): Promise<void> {
    this.busy.set(true);
    this.error.set('');
    try {
      await action();
      await this.loadQueueOnly();
      this.notice.set(`${message}. Alexa puede terminar el audio que ya tenía almacenado.`);
      window.setTimeout(() => this.notice.set(''), 6000);
    } catch (error) { this.error.set(this.apiMessage(error)); }
    finally { this.busy.set(false); }
  }

  private async addCollection(action: () => Promise<string | void>, message: string): Promise<void> {
    this.busy.set(true);
    this.error.set('');
    try {
      const resultMessage = await action();
      await this.loadQueueOnly();
      this.notice.set(`${resultMessage ?? message}. Abre la skill de música en tu Echo para empezar.`);
      window.setTimeout(() => this.notice.set(''), 5000);
    } catch (error) { this.error.set(this.apiMessage(error)); }
    finally { this.busy.set(false); }
  }

  entityArt(entity: SearchEntity): string { return this.albumArt({ id: entity.id, title: entity.name, album: entity.artist ?? '' }); }

  setSearchType(type: SearchType): void {
    this.searchRequestId++;
    this.searchLoading.set(false);
    this.searchType.set(type);
    this.searchOffset.set(0);
    this.searchTracks.set([]);
    this.searchEntities.set([]);
    if (this.query().trim()) void this.search();
  }

  onQueryChange(value: string): void {
    this.searchRequestId++;
    this.searchLoading.set(false);
    this.query.set(value);
    this.searchOffset.set(0);
    this.searchTracks.set([]);
    this.searchEntities.set([]);
    if (this.searchTimer) clearTimeout(this.searchTimer);
    if (value.trim().length < 2) {
      this.searchTotal.set(0);
      this.searchLoading.set(false);
      return;
    }
    this.searchTimer = setTimeout(() => void this.search(), 220);
  }

  searchOnEnter(event: Event): void {
    event.preventDefault();
    if (this.searchTimer) clearTimeout(this.searchTimer);
    this.searchRequestId++;
    this.searchLoading.set(false);
    void this.search();
  }

  async search(loadMore = false): Promise<void> {
    const q = this.query().trim();
    if (q.length < 2 || (this.searchLoading() && !loadMore)) return;
    const requestId = ++this.searchRequestId;
    const offset = loadMore ? this.searchOffset() : 0;
    this.searchLoading.set(true);
    this.error.set('');
    try {
      const response = await this.api.search(q, this.searchType(), 30, offset);
      if (requestId !== this.searchRequestId) return;
      const tracks = response.tracks ?? [];
      const entities = this.searchType() === 'artist' ? response.artists
        : this.searchType() === 'album' ? response.albums
          : this.searchType() === 'playlist' ? response.playlists
            : this.searchType() === 'genre' ? response.genres : [];
      this.searchTracks.set(loadMore ? [...this.searchTracks(), ...tracks] : tracks);
      this.searchEntities.set(loadMore ? [...this.searchEntities(), ...entities] : entities);
      this.searchOffset.set(offset + (entities.length || tracks.length));
      const totalKey = (this.searchType() === 'all' || this.searchType() === 'track' ? 'tracks' : this.searchType()) as keyof NonNullable<typeof response.totals>;
      this.searchTotal.set(response.totals?.[totalKey] ?? tracks.length);
    } catch (error) {
      if (requestId === this.searchRequestId) this.error.set(this.apiMessage(error));
    } finally {
      if (requestId === this.searchRequestId) this.searchLoading.set(false);
    }
  }

  async addTrack(track: SearchTrack): Promise<void> { await this.addTracks([track.id]); }

  showEntityTracks(entity: SearchEntity): void {
    this.searchType.set('all');
    this.onQueryChange(entity.name);
  }

  hasSearchResults(): boolean { return this.searchTracks().length > 0 || this.searchEntities().length > 0; }
  resultLength(): number { return this.searchType() === 'all' || this.searchType() === 'track' ? this.searchTracks().length : this.searchEntities().length; }
  resultCountLabel(): string {
    return this.searchType() === 'artist' ? 'artistas' : this.searchType() === 'album' ? 'álbumes'
      : this.searchType() === 'playlist' ? 'playlists' : this.searchType() === 'genre' ? 'géneros' : 'canciones';
  }

  async addTracks(ids: string[]): Promise<void> {
    if (!ids.length) return;
    this.busy.set(true);
    this.error.set('');
    try {
      await this.api.addTracks(ids);
      await this.loadQueueOnly();
      this.notice.set(ids.length === 1 ? 'Añadida a la cola' : `${ids.length} canciones añadidas`);
      window.setTimeout(() => this.notice.set(''), 2600);
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.busy.set(false);
    }
  }

  private async updateTrackQueue(ids: string[], position: number | undefined, message: string, replace = false): Promise<void> {
    if (!ids.length || this.busy()) return;
    this.closeActionMenu();
    this.busy.set(true);
    this.error.set('');
    try {
      if (replace) await this.api.replaceTracks(ids);
      else await this.api.addTracks(ids, position);
      await this.loadQueueOnly();
      this.notice.set(`${message}. Abre la skill de música en tu Echo para empezar.`);
      window.setTimeout(() => this.notice.set(''), 5000);
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.busy.set(false);
    }
  }

  private firstEditableQueueIndex(): number {
    return this.queue().find(item => !item.locked)?.index ?? this.queue().length;
  }

  private async updateEntityQueue(action: () => Promise<void>, message: string): Promise<void> {
    if (this.busy()) return;
    this.closeActionMenu();
    this.busy.set(true);
    this.error.set('');
    try {
      await action();
      await this.loadQueueOnly();
      this.notice.set(`${message}. Abre la skill de música en tu Echo para empezar.`);
      window.setTimeout(() => this.notice.set(''), 5000);
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.busy.set(false);
    }
  }

  async remove(item: QueueItem): Promise<void> {
    if (item.locked || this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      await this.api.removeAt(item.index);
      await this.loadQueueOnly();
      this.notice.set('Canción quitada de la cola');
      window.setTimeout(() => this.notice.set(''), 2600);
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.busy.set(false);
    }
  }

  async move(item: QueueItem, delta: number): Promise<void> {
    const current = this.queue().findIndex(candidate => candidate.index === item.index);
    const destination = current + delta;
    const target = this.queue()[destination];
    if (!target || item.locked || target.locked || this.busy()) return;
    await this.reorder(item.index, target.index);
  }

  startDrag(event: DragEvent, item: QueueItem): void {
    if (item.locked) { event.preventDefault(); return; }
    this.dragIndex = item.index;
    event.dataTransfer?.setData('text/plain', String(item.index));
    if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move';
  }

  allowDrop(event: DragEvent): void { event.preventDefault(); if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'; }

  async dropOn(event: DragEvent, target: QueueItem): Promise<void> {
    event.preventDefault();
    const from = this.dragIndex ?? Number(event.dataTransfer?.getData('text/plain'));
    this.dragIndex = null;
    if (!Number.isFinite(from) || target.locked || from === target.index) return;
    await this.reorder(from, target.index);
  }

  async clearPending(): Promise<void> {
    if (this.pendingCount() === 0 || this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      await this.api.clearQueue();
      await this.loadQueueOnly();
      this.notice.set('Cola pendiente vaciada');
      window.setTimeout(() => this.notice.set(''), 2600);
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.busy.set(false);
    }
  }

  async startPairing(): Promise<void> {
    this.pairLoading.set(true);
    this.error.set('');
    try {
      const result = await this.api.startPairing();
      this.pairCode.set(result.code);
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.pairLoading.set(false);
    }
  }

  async checkPairing(): Promise<void> {
    this.pairLoading.set(true);
    this.error.set('');
    try {
      const status = await this.api.getPairStatus();
      this.linked.set(status.linked);
      if (status.linked) {
        this.pairCode.set('');
        await this.loadDashboard();
        this.notice.set('Alexa ya está vinculada');
      }
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.pairLoading.set(false);
    }
  }

  async unpair(): Promise<void> {
    this.busy.set(true);
    this.error.set('');
    try {
      await this.api.unpair();
      this.linked.set(false);
      this.pairCode.set('');
      this.queue.set([]);
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.busy.set(false);
    }
  }

  trackByIndex(_: number, item: QueueItem): number { return item.index; }
  trackById(_: number, track: SearchTrack): string { return track.id; }
  duration(value?: number | string): string {
    const seconds = Number(value ?? 0);
    if (!seconds) return '—';
    return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
  }
  formatListeningTime(value: number): string {
    const totalMinutes = Math.floor(Math.max(0, value) / 60);
    const hours = Math.floor(totalMinutes / 60);
    if (hours >= 24) return `${Math.floor(hours / 24).toLocaleString('es-ES')} d ${hours % 24} h`;
    if (hours > 0) return `${hours} h ${totalMinutes % 60} min`;
    return `${totalMinutes} min`;
  }
  formatStatsMonth(value: string): string {
    const [year, month] = value.split('-').map(Number);
    const label = new Intl.DateTimeFormat('es-ES', { month: 'short' }).format(new Date(year, month - 1, 1));
    return `${label} ${String(year).slice(-2)}`;
  }
  formatStatsDate(value: string | null): string {
    if (!value) return 'fecha desconocida';
    const date = new Date(value.includes('T') ? value : `${value.replace(' ', 'T')}Z`);
    return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' }).format(date);
  }
  statsShare(value: number, maximum: number): number {
    return maximum > 0 ? Math.max(4, Math.round(value / maximum * 100)) : 0;
  }
  maxTimelineCount(stats: LibraryStatistics): number {
    return stats.timeline.reduce((max, month) => Math.max(max, month.finished, month.ignored), 0);
  }
  albumArt(track: { id?: string; track_id?: string; title: string; album?: string }): string {
    const colors = ['mint', 'peach', 'lilac', 'blue', 'yellow'];
    const source = `${track.id ?? track.track_id ?? ''}${track.title}${track.album ?? ''}`;
    let hash = 0;
    for (const char of source) hash = (hash * 31 + char.charCodeAt(0)) | 0;
    return colors[Math.abs(hash) % colors.length];
  }

  private async reorder(from: number, to: number): Promise<void> {
    this.busy.set(true);
    this.error.set('');
    try {
      await this.api.reorder(from, to);
      await this.loadQueueOnly();
      this.notice.set('Orden actualizado');
      window.setTimeout(() => this.notice.set(''), 2000);
    } catch (error) {
      this.error.set(this.apiMessage(error));
    } finally {
      this.busy.set(false);
    }
  }

  private async loadQueueOnly(): Promise<void> {
    const queue = await this.api.getQueue();
    this.queue.set(queue.items ?? []);
    this.pendingCount.set(queue.pending_count ?? queue.items?.filter(item => !item.locked).length ?? 0);
  }

  private async refreshQueueSilently(): Promise<void> {
    if (this.queueRefreshInFlight || this.view() !== 'queue' || !this.auth.user() || !this.linked()) return;
    this.queueRefreshInFlight = true;
    try {
      await this.loadQueueOnly();
    } catch {
      // Keep the current queue visible; the next interval will retry.
    } finally {
      this.queueRefreshInFlight = false;
    }
  }

  private apiMessage(error: unknown): string {
    const message = error instanceof Error ? error.message : '';
    if (message.includes('NO_ARTIST_WITH_ENOUGH_TRACKS')) return 'No hay ningún artista con más de 10 canciones en tu biblioteca.';
    if (message.includes('ALEXA_NOT_PAIRED')) return 'Vincula esta cuenta con Alexa para gestionar la cola.';
    if (message.includes('QUEUE_POSITION_LOCKED')) return 'Alexa ya ha recibido esa canción. La cola se ha actualizado.';
    if (message.includes('AUTH_REQUIRED')) return 'La sesión ha caducado. Vuelve a iniciar sesión.';
    return message || 'No se ha podido conectar con la API. Comprueba la conexión e inténtalo de nuevo.';
  }

}
