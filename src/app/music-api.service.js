import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { AuthService } from './auth.service';
import { environment } from '../environments/environment';
import * as i0 from "@angular/core";
export class MusicApiService {
    http = inject(HttpClient);
    auth = inject(AuthService);
    baseUrl = environment.apiBaseUrl.replace(/\/$/, '');
    async getQueue() {
        const queue = this.unwrap(await firstValueFrom(this.http.get(this.url('queue'), { headers: await this.headers() })));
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
    async getQueueAudio(track_id) {
        return this.unwrap(await firstValueFrom(this.http.post(this.url('queue_audio'), { track_id }, { headers: await this.headers() })));
    }
    async getPairStatus() {
        return this.unwrap(await firstValueFrom(this.http.get(this.url('queue_pair_status'), { headers: await this.headers() })));
    }
    async startPairing() {
        return this.unwrap(await firstValueFrom(this.http.post(this.url('queue_pair_start'), {}, { headers: await this.headers() })));
    }
    async unpair() {
        await firstValueFrom(this.http.post(this.url('queue_unpair'), {}, { headers: await this.headers() }));
    }
    async search(q, type, limit, offset) {
        const params = new HttpParams().set('q', q).set('type', type).set('limit', limit).set('offset', offset);
        const response = this.unwrap(await firstValueFrom(this.http.get(this.url('library_search'), { headers: await this.headers(), params })));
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
    async syncLibrary() {
        return this.unwrap(await firstValueFrom(this.http.post(this.url('library_sync'), {}, { headers: await this.headers() })));
    }
    async getArtists(q = '', limit = 60, offset = 0) {
        const params = new HttpParams().set('q', q).set('limit', limit).set('offset', offset);
        return this.unwrap(await firstValueFrom(this.http.get(this.url('library_artists'), { headers: await this.headers(), params })));
    }
    async getAlbums(q = '', artistId = '', limit = 60, offset = 0) {
        let params = new HttpParams().set('q', q).set('limit', limit).set('offset', offset);
        if (artistId)
            params = params.set('artist_id', artistId);
        return this.unwrap(await firstValueFrom(this.http.get(this.url('library_albums'), { headers: await this.headers(), params })));
    }
    async getCollectionTracks(type, id) {
        const params = new HttpParams().set('type', type).set('id', id);
        const response = this.unwrap(await firstValueFrom(this.http.get(this.url('library_collection_tracks'), { headers: await this.headers(), params })));
        return (response.items ?? []).map(track => ({ ...track, duration: track.duration_seconds ?? track.duration }));
    }
    async getLibraryStatistics() {
        return this.unwrap(await firstValueFrom(this.http.get(this.url('library_statistics'), { headers: await this.headers() })));
    }
    async getAlexaLogs(status, beforeId = null) {
        let params = new HttpParams().set('limit', 25);
        if (status)
            params = params.set('status', status);
        if (beforeId)
            params = params.set('before_id', beforeId);
        return this.unwrap(await firstValueFrom(this.http.get(this.url('alexa_logs'), { headers: await this.headers(), params })));
    }
    async getAlexaLog(id) {
        return this.unwrap(await firstValueFrom(this.http.get(this.url('alexa_logs'), { headers: await this.headers(), params: new HttpParams().set('id', id) }))).item;
    }
    async getRandomPreferences() {
        return this.unwrap(await firstValueFrom(this.http.get(this.url('library_preferences'), { headers: await this.headers() }))).items ?? [];
    }
    async saveRandomPreference(preference) {
        return this.unwrap(await firstValueFrom(this.http.post(this.url('library_preference_save'), preference, { headers: await this.headers() })));
    }
    async getPodcasts(podcastId, offset = 0, episodes = false) {
        let params = new HttpParams().set('scope', episodes ? 'episodes' : 'list');
        if (episodes)
            params = params.set('limit', 30).set('offset', offset);
        if (podcastId)
            params = params.set('podcast_id', podcastId);
        return this.unwrap(await firstValueFrom(this.http.get(this.url('podcasts'), { headers: await this.headers(), params })));
    }
    async setPodcastListened(episode_id, listened) {
        await firstValueFrom(this.http.post(this.url('podcast_listened'), { episode_id, listened }, { headers: await this.headers() }));
    }
    async addPodcast(url) {
        await firstValueFrom(this.http.post(this.url('podcast_add'), { url }, { headers: await this.headers() }));
    }
    async deletePodcast(id) {
        await firstValueFrom(this.http.post(this.url('podcast_delete'), { id }, { headers: await this.headers() }));
    }
    async addPodcastEpisode(episode_id) {
        await firstValueFrom(this.http.post(this.url('podcast_queue_add'), { episode_id }, { headers: await this.headers() }));
    }
    async getRadios() {
        return this.unwrap(await firstValueFrom(this.http.get(this.url('radios'), { headers: await this.headers() }))).items ?? [];
    }
    async saveRadio(radio) {
        return this.unwrap(await firstValueFrom(this.http.post(this.url('radio_save'), radio, { headers: await this.headers() }))).item;
    }
    async deleteRadio(radio_id) {
        await firstValueFrom(this.http.post(this.url('radio_delete'), { radio_id }, { headers: await this.headers() }));
    }
    async addTracks(track_ids, position) {
        await firstValueFrom(this.http.post(this.url('queue_add'), { track_ids, ...(position === undefined ? {} : { position }) }, { headers: await this.headers() }));
    }
    async replaceTracks(track_ids) {
        await firstValueFrom(this.http.post(this.url('queue_replace'), { track_ids }, { headers: await this.headers() }));
    }
    async addArtist(artist_id, position) {
        await firstValueFrom(this.http.post(this.url('queue_add_artist'), { artist_id, ...(position === undefined ? {} : { position }) }, { headers: await this.headers() }));
    }
    async addAlbum(album_id, position) {
        await firstValueFrom(this.http.post(this.url('queue_add_album'), { album_id, ...(position === undefined ? {} : { position }) }, { headers: await this.headers() }));
    }
    async replaceArtist(artist_id) {
        await firstValueFrom(this.http.post(this.url('queue_add_artist'), { artist_id, replace_queue: true }, { headers: await this.headers() }));
    }
    async replaceAlbum(album_id) {
        await firstValueFrom(this.http.post(this.url('queue_add_album'), { album_id, replace_queue: true }, { headers: await this.headers() }));
    }
    async addRadio(radio_id) {
        await firstValueFrom(this.http.post(this.url('queue_add_radio'), { radio_id }, { headers: await this.headers() }));
    }
    async replaceRadio(radio_id) {
        await firstValueFrom(this.http.post(this.url('queue_add_radio'), { radio_id, replace_queue: true }, { headers: await this.headers() }));
    }
    async addRandomGroup() {
        return this.unwrap(await firstValueFrom(this.http.post(this.url('queue_add_random_group'), {}, { headers: await this.headers() })));
    }
    async removeAt(index) {
        await firstValueFrom(this.http.post(this.url('queue_remove'), { index }, { headers: await this.headers() }));
    }
    async reorder(from_index, to_index) {
        await firstValueFrom(this.http.post(this.url('queue_reorder'), { from_index, to_index }, { headers: await this.headers() }));
    }
    async clearQueue() {
        await firstValueFrom(this.http.post(this.url('queue_clear'), {}, { headers: await this.headers() }));
    }
    async headers() {
        return new HttpHeaders({ Authorization: `Bearer ${await this.auth.idToken()}` });
    }
    url(path) { return `${this.baseUrl}/${path}`; }
    unwrap(value) {
        const body = value;
        if (body?.error)
            throw new Error(`${body.error.code ?? 'API_ERROR'}${body.error.message ? `: ${body.error.message}` : ''}`);
        return (body?.data ?? value);
    }
    static ɵfac = function MusicApiService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MusicApiService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: MusicApiService, factory: MusicApiService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MusicApiService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
