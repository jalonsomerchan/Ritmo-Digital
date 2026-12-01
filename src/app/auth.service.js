import { Injectable, signal } from '@angular/core';
import { GoogleAuthProvider, getAuth, getRedirectResult, onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut, } from 'firebase/auth';
import { app, firebaseConfigured } from './firebase';
import * as i0 from "@angular/core";
export class AuthService {
    configured = firebaseConfigured;
    user = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "user" }] : /* istanbul ignore next */ []));
    authError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "authError" }] : /* istanbul ignore next */ []));
    auth = app ? getAuth(app) : null;
    constructor() {
        if (this.auth) {
            void getRedirectResult(this.auth).catch(error => this.authError.set(this.message(error)));
        }
    }
    listen(callback) {
        if (!this.auth) {
            callback(null);
            return () => undefined;
        }
        return onAuthStateChanged(this.auth, user => {
            this.user.set(user);
            if (user)
                this.authError.set('');
            callback(user);
        });
    }
    async signInWithGoogle() {
        if (!this.auth)
            throw new Error('FIREBASE_NOT_CONFIGURED');
        this.authError.set('');
        const provider = new GoogleAuthProvider();
        const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
        const isMobile = isIPadOS || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        if (isMobile)
            await signInWithRedirect(this.auth, provider);
        else
            await signInWithPopup(this.auth, provider);
    }
    async signOut() {
        if (this.auth)
            await signOut(this.auth);
    }
    async idToken() {
        const user = this.user();
        if (!user)
            throw new Error('AUTH_REQUIRED');
        return user.getIdToken();
    }
    get email() { return this.user()?.email ?? ''; }
    message(error) {
        const code = error?.code;
        const messages = {
            'auth/popup-closed-by-user': 'Se cerró la ventana de Google antes de completar el acceso.',
            'auth/popup-blocked': 'El navegador bloqueó la ventana de Google. Permite las ventanas emergentes e inténtalo de nuevo.',
            'auth/unauthorized-domain': 'Este dominio todavía no está autorizado en Firebase Authentication.',
            'auth/operation-not-allowed': 'Activa el proveedor Google en Firebase Authentication.',
            'auth/network-request-failed': 'No hay conexión con Google. Comprueba tu conexión e inténtalo de nuevo.',
            'auth/cancelled-popup-request': 'Ya hay una ventana de acceso abierta.',
        };
        return messages[code ?? ''] ?? 'No se ha podido iniciar sesión con Google. Inténtalo de nuevo.';
    }
    static ɵfac = function AuthService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AuthService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AuthService, factory: AuthService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AuthService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [], null); })();
