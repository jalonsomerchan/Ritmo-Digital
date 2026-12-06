import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { AuthService } from './auth.service';
import { environment } from '../environments/environment';

export type AlexaLogStatus = 'pending' | 'responded' | 'error' | 'no_response';

export interface AlexaLog {
  id: string;
  received_at: string;
  completed_at: string | null;
  http_method: string;
  request_id: string | null;
  request_type: string | null;
  intent_name: string | null;
  has_response: boolean;
  http_status: number | null;
  status: AlexaLogStatus;
  error_code: string | null;
  duration_ms: number | null;
}

export interface AlexaLogDetail extends AlexaLog {
  request_json: unknown;
  response_json: unknown;
}

export interface QueueItem {
  index: number;
  track_id: string;
  locked: boolean;
  title: string;
  artist?: string;
  album?: string;
  duration?: number | string;
  duration_seconds?: number | string;
  year?: number | string;
  genres?: string[] | string;
  artwork_url?: string | null;
  track?: SearchTrack | null;
}

export interface SearchTrack {
  id: string;
  artist_id?: string;
  album_id?: string;
  title: string;
  artist?: string;
  album?: string;
  duration?: number | string;
  duration_seconds?: number | string;
  year?: number | string;
  genres?: string[] | string;
  artwork_url?: string | null;
}

export interface QueueResponse {
  items: QueueItem[];
  count?: number;
  locked_through_index?: number;
  editable_from_index?: number;
  pending_count?: number;
}

export interface SearchResponse {
  tracks: SearchTrack[];
  artists: SearchEntity[];
  albums: SearchEntity[];
  playlists: SearchEntity[];
  genres: SearchEntity[];
  totals?: { tracks?: number; artists?: number; albums?: number; playlists?: number; genres?: number };
}

export interface LibrarySyncResponse {
  synced_at: string | null;
  counts: { tracks: number; artists: number; albums: number; playlists: number };
}

export type LibraryItemType = 'artist' | 'album' | 'track';

export interface RandomPreference {
  type: LibraryItemType;
  id: string;
  exclude_group_random: boolean;
  exclude_random: boolean;
}

export interface Podcast { id: number; title: string; feed_url: string; artwork_url: string | null; updated_at: string | null; last_error: string | null; }
export interface PodcastEpisode { id: number; podcast_id: number; title: string; artwork_url: string | null; published_at: string | null; duration_seconds?: number | string | null; listened: number | boolean | string; }

export interface MusicRadio {
  id: number;
  name: string;
  artist_ids: string[];
}

export interface OnlineRadioCatalogChannel {
  name?: string;
  logo?: string;
  web?: string;
  options?: Array<{ format?: string; url?: string }>;
}

export interface OnlineRadioCatalog {
  countries?: Array<{
    name?: string;
    ambits?: Array<{ name?: string; channels?: OnlineRadioCatalogChannel[] }>;
  }>;
}

export interface SearchEntity {
  id?: string;
  name: string;
  track_count?: number;
  year?: number | string;
  artist?: string;
  artist_id?: string;
  artwork_url?: string | null;
}

export interface LibraryStatistics {
  totals: {
    finished: number;
    ignored: number;
    listening_seconds: number;
    unique_tracks: number;
    unique_artists: number;
  };
  top_artists: Array<{ id: string; name: string; play_count: number; artwork_url?: string | null }>;
  top_albums: Array<{ id: string; name: string; artist: string; play_count: number; artwork_url?: string | null }>;
  top_tracks: Array<{ id: string; title: string; artist: string; album: string; play_count: number; artwork_url?: string | null }>;
  ignored_tracks: Array<{ id: string; title: string; artist: string; album: string; ignore_count: number; artwork_url?: string | null }>;
  timeline: Array<{ month: string; finished: number; ignored: number }>;
  recent: Array<{ track_id: string; title: string; artist: string; album: string; outcome: 'finished' | 'skipped'; event_at: string | null; heard_seconds: number; artwork_url?: string | null }>;
}

@Injectable({ providedIn: 'root' })
export class MusicApiService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);
  private readonly baseUrl = environment.apiBaseUrl.replace(/\/$/, '');

  async getQueue(): Promise<QueueResponse> {
    const queue = this.unwrap<QueueResponse>(await firstValueFrom(this.http.get(this.url('queue'), { headers: await this.headers() })));
    return {
      ...queue,
      items: (queue.items ?? []).map(item => ({
        ...item,
        ...(item.track ?? {}),
        track_id: item.track_id,
        title: item.track?.title ?? item.title ?? 'Pista no disponible',
        duration: item.track?.duration_seconds ?? item.duration,
        locked: Boolean(item.locked),
      })),
    };
  }

  async getQueueAudio(track_id: string): Promise<{ url: string }> {
    return this.unwrap(await firstValueFrom(this.http.post(this.url('queue_audio'), { track_id }, { headers: await this.headers() })));
  }

  async getPairStatus(): Promise<{ linked: boolean }> {
    return this.unwrap<{ linked: boolean }>(await firstValueFrom(this.http.get(this.url('queue_pair_status'), { headers: await this.headers() })));
  }

  async startPairing(): Promise<{ code: string }> {
    return this.unwrap<{ code: string }>(await firstValueFrom(this.http.post(this.url('queue_pair_start'), {}, { headers: await this.headers() })));
  }

  async unpair(): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_unpair'), {}, { headers: await this.headers() }));
  }

  async search(q: string, type: string, limit: number, offset: number): Promise<SearchResponse> {
    const params = new HttpParams().set('q', q).set('type', type).set('limit', limit).set('offset', offset);
    const response = this.unwrap<{ results?: Partial<SearchResponse>; total?: SearchResponse['totals'] } & Partial<SearchResponse>>(
      await firstValueFrom(this.http.get(this.url('library_search'), { headers: await this.headers(), params })),
    );
    const results = response.results ?? response;
    return {
      tracks: (results.tracks ?? []).map(track => ({ ...track, duration: track.duration_seconds ?? track.duration })),
      artists: results.artists ?? [],
      albums: results.albums ?? [],
      playlists: results.playlists ?? [],
      genres: results.genres ?? [],
      totals: response.total ?? response.totals,
    };
  }

  async syncLibrary(): Promise<LibrarySyncResponse> {
    return this.unwrap<LibrarySyncResponse>(await firstValueFrom(
      this.http.post(this.url('library_sync'), {}, { headers: await this.headers() }),
    ));
  }

  async getArtists(q = '', limit = 60, offset = 0): Promise<{ items: SearchEntity[]; total: number }> {
    const params = new HttpParams().set('q', q).set('limit', limit).set('offset', offset);
    return this.unwrap<{ items: SearchEntity[]; total: number }>(await firstValueFrom(this.http.get(this.url('library_artists'), { headers: await this.headers(), params })));
  }

  async getAlbums(q = '', artistId = '', limit = 60, offset = 0): Promise<{ items: SearchEntity[]; total: number }> {
    let params = new HttpParams().set('q', q).set('limit', limit).set('offset', offset);
    if (artistId) params = params.set('artist_id', artistId);
    return this.unwrap<{ items: SearchEntity[]; total: number }>(await firstValueFrom(this.http.get(this.url('library_albums'), { headers: await this.headers(), params })));
  }

  async getCollectionTracks(type: 'artist' | 'album', id: string): Promise<SearchTrack[]> {
    const params = new HttpParams().set('type', type).set('id', id);
    const response = this.unwrap<{ items: SearchTrack[] }>(await firstValueFrom(
      this.http.get(this.url('library_collection_tracks'), { headers: await this.headers(), params }),
    ));
    return (response.items ?? []).map(track => ({ ...track, duration: track.duration_seconds ?? track.duration }));
  }

  async getLibraryStatistics(): Promise<LibraryStatistics> {
    return this.unwrap<LibraryStatistics>(await firstValueFrom(
      this.http.get(this.url('library_statistics'), { headers: await this.headers() }),
    ));
  }

  async getAlexaLogs(status: AlexaLogStatus | '', beforeId: string | null = null): Promise<{ items: AlexaLog[]; next_before_id: string | null }> {
    let params = new HttpParams().set('limit', 25);
    if (status) params = params.set('status', status);
    if (beforeId) params = params.set('before_id', beforeId);
    return this.unwrap<{ items: AlexaLog[]; next_before_id: string | null }>(await firstValueFrom(
      this.http.get(this.url('alexa_logs'), { headers: await this.headers(), params }),
    ));
  }

  async getAlexaLog(id: string): Promise<AlexaLogDetail> {
    return this.unwrap<{ item: AlexaLogDetail }>(await firstValueFrom(
      this.http.get(this.url('alexa_logs'), { headers: await this.headers(), params: new HttpParams().set('id', id) }),
    )).item;
  }

  async getRandomPreferences(): Promise<RandomPreference[]> {
    return this.unwrap<{ items: RandomPreference[] }>(await firstValueFrom(
      this.http.get(this.url('library_preferences'), { headers: await this.headers() }),
    )).items ?? [];
  }

  async saveRandomPreference(preference: RandomPreference): Promise<RandomPreference> {
    return this.unwrap<RandomPreference>(await firstValueFrom(this.http.post(
      this.url('library_preference_save'), preference, { headers: await this.headers() },
    )));
  }

  async getPodcasts(podcastId?: number, offset = 0, episodes = false): Promise<{ items: Podcast[]; episodes?: PodcastEpisode[]; has_more?: boolean }> {
    let params = new HttpParams().set('scope', episodes ? 'episodes' : 'list');
    if (episodes) params = params.set('limit', 30).set('offset', offset);
    if (podcastId) params = params.set('podcast_id', podcastId);
    return this.unwrap(await firstValueFrom(this.http.get(this.url('podcasts'), { headers: await this.headers(), params })));
  }
  async setPodcastListened(episode_id: number, listened: boolean): Promise<void> {
    await firstValueFrom(this.http.post(this.url('podcast_listened'), { episode_id, listened }, { headers: await this.headers() }));
  }
  async addPodcast(url: string): Promise<void> {
    await firstValueFrom(this.http.post(this.url('podcast_add'), { url }, { headers: await this.headers() }));
  }
  async deletePodcast(id: number): Promise<void> {
    await firstValueFrom(this.http.post(this.url('podcast_delete'), { id }, { headers: await this.headers() }));
  }
  async addPodcastEpisode(episode_id: number): Promise<void> {
    await this.addPodcastEpisodes([episode_id]);
  }
  async addPodcastEpisodes(episode_ids: number[]): Promise<void> {
    if (!episode_ids.length) return;
    await firstValueFrom(this.http.post(this.url('podcast_queue_add'), { episode_ids }, { headers: await this.headers() }));
  }

  async getRadios(): Promise<MusicRadio[]> {
    return this.unwrap<{ items: MusicRadio[] }>(await firstValueFrom(
      this.http.get(this.url('radios'), { headers: await this.headers() }),
    )).items ?? [];
  }

  async getOnlineRadioCatalog(): Promise<OnlineRadioCatalog> {
    return this.unwrap<OnlineRadioCatalog>(await firstValueFrom(
      this.http.get(this.url('radios_online'), { headers: await this.headers() }),
    ));
  }

  async saveRadio(radio: { name: string; artist_ids: string[]; radio_id?: number }): Promise<MusicRadio> {
    return this.unwrap<{ item: MusicRadio }>(await firstValueFrom(this.http.post(
      this.url('radio_save'), radio, { headers: await this.headers() },
    ))).item;
  }

  async deleteRadio(radio_id: number): Promise<void> {
    await firstValueFrom(this.http.post(this.url('radio_delete'), { radio_id }, { headers: await this.headers() }));
  }

  async addTracks(track_ids: string[], position?: number): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_add'), { track_ids, ...(position === undefined ? {} : { position }) }, { headers: await this.headers() }));
  }

  async replaceTracks(track_ids: string[]): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_replace'), { track_ids }, { headers: await this.headers() }));
  }

  async addArtist(artist_id: string, position?: number): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_add_artist'), { artist_id, ...(position === undefined ? {} : { position }) }, { headers: await this.headers() }));
  }

  async addAlbum(album_id: string, position?: number): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_add_album'), { album_id, ...(position === undefined ? {} : { position }) }, { headers: await this.headers() }));
  }

  async replaceArtist(artist_id: string): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_add_artist'), { artist_id, replace_queue: true }, { headers: await this.headers() }));
  }

  async replaceAlbum(album_id: string): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_add_album'), { album_id, replace_queue: true }, { headers: await this.headers() }));
  }

  async addRadio(radio_id: number): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_add_radio'), { radio_id }, { headers: await this.headers() }));
  }

  async replaceRadio(radio_id: number): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_add_radio'), { radio_id, replace_queue: true }, { headers: await this.headers() }));
  }

  async addRandomGroup(): Promise<{ artist: string }> {
    return this.unwrap<{ artist: string }>(await firstValueFrom(this.http.post(
      this.url('queue_add_random_group'), {}, { headers: await this.headers() },
    )));
  }

  async removeAt(index: number): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_remove'), { index }, { headers: await this.headers() }));
  }

  async reorder(from_index: number, to_index: number): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_reorder'), { from_index, to_index }, { headers: await this.headers() }));
  }

  async clearQueue(): Promise<void> {
    await firstValueFrom(this.http.post(this.url('queue_clear'), {}, { headers: await this.headers() }));
  }

  private async headers(): Promise<HttpHeaders> {
    return new HttpHeaders({ Authorization: `Bearer ${await this.auth.idToken()}` });
  }

  private url(path: string): string { return `${this.baseUrl}/${path}`; }

  private unwrap<T>(value: unknown): T {
    const body = value as { data?: T; error?: { code?: string; message?: string }; code?: string; message?: string };
    if (body?.error) throw new Error(`${body.error.code ?? 'API_ERROR'}${body.error.message ? `: ${body.error.message}` : ''}`);
    return (body?.data ?? value) as T;
  }
}
