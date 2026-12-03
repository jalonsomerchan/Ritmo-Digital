import { Component, HostListener, ViewChild, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from './auth.service';
import { AlexaLogs } from './alexa-logs';
import { MusicApiService } from './music-api.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _c0 = ["webAudio"];
const _forTrack0 = ($index, $item) => $item.id;
const _forTrack1 = ($index, $item) => $item.id ?? $item.name;
const _forTrack2 = ($index, $item) => $item.month;
const _forTrack3 = ($index, $item) => $item.track_id + $item.event_at;
const _forTrack4 = ($index, $item) => $item.index;
function App_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "main", 2)(1, "span", 7);
    i0.ɵɵelement(2, "span")(3, "span")(4, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span", 8);
    i0.ɵɵtext(6, "Preparando tu m\u00FAsica\u2026");
    i0.ɵɵelementEnd()();
} }
function App_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "main", 3)(1, "div", 9)(2, "span", 7);
    i0.ɵɵelement(3, "span")(4, "span")(5, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p", 10);
    i0.ɵɵtext(7, "MI M\u00DASICA \u00B7 ALEXA");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "h1");
    i0.ɵɵtext(9, "Tu m\u00FAsica,");
    i0.ɵɵelement(10, "br");
    i0.ɵɵtext(11, "en su sitio.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "p", 11);
    i0.ɵɵtext(13, "No se encontr\u00F3 una configuraci\u00F3n Firebase v\u00E1lida. Revisa las variables ");
    i0.ɵɵelementStart(14, "code");
    i0.ɵɵtext(15, "VITE_FIREBASE_*");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(16, " de ");
    i0.ɵɵelementStart(17, "code");
    i0.ɵɵtext(18, ".env.local");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(19, " y vuelve a iniciar la app.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "div", 12);
    i0.ɵɵelement(21, "span", 13);
    i0.ɵɵtext(22, " La configuraci\u00F3n se guarda en el proyecto, nunca se pide por esta pantalla.");
    i0.ɵɵelementEnd()()();
} }
function App_Conditional_2_Conditional_48_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 30)(1, "span");
    i0.ɵɵtext(2, "!");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.error() || ctx_r1.auth.authError());
} }
function App_Conditional_2_Conditional_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "span", 34);
    i0.ɵɵtext(1, " Conectando con Google\u2026 ");
} }
function App_Conditional_2_Conditional_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "svg", 35);
    i0.ɵɵelement(1, "path", 36)(2, "path", 37)(3, "path", 38)(4, "path", 39);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(5, " Continuar con Google ");
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(6, "span", 40);
    i0.ɵɵtext(7, "\u2192");
    i0.ɵɵelementEnd();
} }
function App_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "main", 4)(1, "section", 14)(2, "div", 15)(3, "span", 16)(4, "span", 7);
    i0.ɵɵelement(5, "span")(6, "span")(7, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(8, " RITMO DIGITAL");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span", 17);
    i0.ɵɵelement(10, "i");
    i0.ɵɵtext(11, " TU BIBLIOTECA");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "div", 18)(13, "div", 19);
    i0.ɵɵelement(14, "div", 20);
    i0.ɵɵelementStart(15, "div", 21)(16, "span", 7);
    i0.ɵɵelement(17, "span")(18, "span")(19, "span");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(20, "span", 22);
    i0.ɵɵtext(21, "\u266B");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "span", 23);
    i0.ɵɵtext(23, "\u266A");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "p", 24);
    i0.ɵɵtext(25, "La banda sonora");
    i0.ɵɵelement(26, "br");
    i0.ɵɵtext(27, "de tu d\u00EDa.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "div", 25)(29, "span");
    i0.ɵɵtext(30, "IBROADCAST LIBRARY");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "span");
    i0.ɵɵtext(32, "01 \u2014 03");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(33, "section", 26)(34, "div", 27)(35, "span", 7);
    i0.ɵɵelement(36, "span")(37, "span")(38, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "span");
    i0.ɵɵtext(40, "RITMO DIGITAL");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(41, "div", 28)(42, "p", 10);
    i0.ɵɵtext(43, "ACCESO PERSONAL");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "h1");
    i0.ɵɵtext(45, "Hola de nuevo.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "p", 29);
    i0.ɵɵtext(47, "Entra con Google para ordenar lo que sonar\u00E1 despu\u00E9s.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(48, App_Conditional_2_Conditional_48_Template, 4, 1, "p", 30);
    i0.ɵɵelementStart(49, "button", 31);
    i0.ɵɵlistener("click", function App_Conditional_2_Template_button_click_49_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.signInWithGoogle()); });
    i0.ɵɵconditionalCreate(50, App_Conditional_2_Conditional_50_Template, 2, 0)(51, App_Conditional_2_Conditional_51_Template, 8, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "p", 32);
    i0.ɵɵtext(53, "Acceso protegido con tu cuenta de Google");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(54, "div", 33)(55, "span");
    i0.ɵɵtext(56, "RITMO DIGITAL");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(57, "span");
    i0.ɵɵtext(58, "HECHO PARA ESCUCHAR");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(48);
    i0.ɵɵconditional(ctx_r1.error() || ctx_r1.auth.authError() ? 48 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.busy() ? 50 : 51);
} }
function App_Conditional_3_Conditional_36_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 55)(1, "span", 60);
    i0.ɵɵtext(2, "C\u00D3DIGO DE EMPAREJAMIENTO");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 61);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "ol", 62)(6, "li");
    i0.ɵɵtext(7, "Abre la skill de m\u00FAsica en tu Echo.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "li");
    i0.ɵɵtext(9, "Di ");
    i0.ɵɵelementStart(10, "strong");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(12, ".");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "li");
    i0.ɵɵtext(14, "Cuando Alexa confirme, comprueba el v\u00EDnculo.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "button", 63);
    i0.ɵɵlistener("click", function App_Conditional_3_Conditional_36_Template_button_click_15_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.checkPairing()); });
    i0.ɵɵtext(16);
    i0.ɵɵelementStart(17, "span");
    i0.ɵɵtext(18, "\u2192");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "button", 64);
    i0.ɵɵlistener("click", function App_Conditional_3_Conditional_36_Template_button_click_19_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.startPairing()); });
    i0.ɵɵtext(20, "Generar otro c\u00F3digo");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.pairCode());
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1("\u00ABvincula la cola ", ctx_r1.pairCode(), "\u00BB");
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", ctx_r1.pairLoading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.pairLoading() ? "Comprobando\u2026" : "Ya lo he vinculado", " ");
} }
function App_Conditional_3_Conditional_37_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 65);
    i0.ɵɵlistener("click", function App_Conditional_3_Conditional_37_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.startPairing()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "\u2192");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r1.pairLoading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.pairLoading() ? "Preparando c\u00F3digo\u2026" : "Vincular con Alexa", " ");
} }
function App_Conditional_3_Conditional_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 57)(1, "span");
    i0.ɵɵtext(2, "!");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function App_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "main", 5)(1, "header", 41)(2, "a", 42);
    i0.ɵɵlistener("click", function App_Conditional_3_Template_a_click_2_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.signOut()); });
    i0.ɵɵelementStart(3, "span", 7);
    i0.ɵɵelement(4, "span")(5, "span")(6, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(7, " RITMO DIGITAL");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 43);
    i0.ɵɵlistener("click", function App_Conditional_3_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.signOut()); });
    i0.ɵɵelementStart(9, "span", 44);
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "span");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "span", 45);
    i0.ɵɵtext(14, "\u2197");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(15, "section", 46)(16, "div", 47);
    i0.ɵɵelement(17, "div", 48)(18, "div", 49);
    i0.ɵɵelementStart(19, "div", 50);
    i0.ɵɵelement(20, "span", 51)(21, "span", 52);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "div", 53)(23, "span", 7);
    i0.ɵɵelement(24, "span")(25, "span")(26, "span");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(27, "p", 10);
    i0.ɵɵtext(28, "UN SOLO PASO");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "h1");
    i0.ɵɵtext(30, "Conecta tu");
    i0.ɵɵelement(31, "br");
    i0.ɵɵelementStart(32, "em");
    i0.ɵɵtext(33, "cola con Alexa.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "p", 54);
    i0.ɵɵtext(35, "As\u00ED podr\u00E1s ordenar desde aqu\u00ED las canciones que escucha tu Echo.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(36, App_Conditional_3_Conditional_36_Template, 21, 4, "div", 55)(37, App_Conditional_3_Conditional_37_Template, 4, 2, "button", 56);
    i0.ɵɵconditionalCreate(38, App_Conditional_3_Conditional_38_Template, 4, 1, "p", 57);
    i0.ɵɵelementStart(39, "p", 58);
    i0.ɵɵtext(40, "El c\u00F3digo es de un solo uso y caduca a los 10 minutos.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(41, "p", 59);
    i0.ɵɵtext(42, "MI M\u00DASICA, A TU MANERA ");
    i0.ɵɵelementStart(43, "span");
    i0.ɵɵtext(44, "\u2022");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(45);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(ctx_r1.auth.email.charAt(0).toUpperCase());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.auth.email);
    i0.ɵɵadvance(24);
    i0.ɵɵconditional(ctx_r1.pairCode() ? 36 : 37);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.error() ? 38 : -1);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.auth.email);
} }
function App_Conditional_4_Conditional_116_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 97)(1, "span");
    i0.ɵɵtext(2, "!");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 124);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_116_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.error.set("")); });
    i0.ɵɵtext(6, "\u00D7");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function App_Conditional_4_Conditional_117_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 98)(1, "span");
    i0.ɵɵtext(2, "\u2713");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.notice());
} }
function App_Conditional_4_Conditional_118_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-alexa-logs");
} }
function App_Conditional_4_Conditional_119_Conditional_21_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 126);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_119_Conditional_21_Conditional_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r10); const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.loadPodcastEpisodes(true)); });
    i0.ɵɵtext(1, "Buscar m\u00E1s episodios");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_119_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 129)(1, "span");
    i0.ɵɵtext(2, "\u25C9");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(7, App_Conditional_4_Conditional_119_Conditional_21_Conditional_7_Template, 2, 0, "button", 131);
    i0.ɵɵelementStart(8, "button", 126);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_119_Conditional_21_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r9); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.openPodcasts()); });
    i0.ɵɵtext(9, "Ver podcasts");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.podcasts().length ? "No hay episodios para mostrar" : "A\u00FAn no tienes programas");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.podcasts().length ? "Prueba a cambiar el filtro o vuelve m\u00E1s tarde." : "A\u00F1ade un podcast para descubrir sus \u00FAltimos episodios.");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.podcastHasMore() ? 7 : -1);
} }
function App_Conditional_4_Conditional_119_Conditional_22_For_2_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 137);
} if (rf & 2) {
    const episode_r12 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", episode_r12.artwork_url, i0.ɵɵsanitizeUrl);
} }
function App_Conditional_4_Conditional_119_Conditional_22_For_2_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, " \u25C9 ");
} }
function App_Conditional_4_Conditional_119_Conditional_22_For_2_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 141);
    i0.ɵɵtext(1, "\u2713 Escuchado");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_119_Conditional_22_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 135)(1, "div", 136);
    i0.ɵɵconditionalCreate(2, App_Conditional_4_Conditional_119_Conditional_22_For_2_Conditional_2_Template, 1, 1, "img", 137)(3, App_Conditional_4_Conditional_119_Conditional_22_For_2_Conditional_3_Template, 1, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 138)(5, "span", 139);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span", 140);
    i0.ɵɵtext(10);
    i0.ɵɵconditionalCreate(11, App_Conditional_4_Conditional_119_Conditional_22_For_2_Conditional_11_Template, 2, 0, "span", 141);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "div", 142)(13, "button", 143);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_119_Conditional_22_For_2_Template_button_click_13_listener() { const episode_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playPodcastInBrowser(episode_r12)); });
    i0.ɵɵtext(14, "\u25B6 ");
    i0.ɵɵelementStart(15, "span");
    i0.ɵɵtext(16, "Escuchar");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "button", 144);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_119_Conditional_22_For_2_Template_button_click_17_listener() { const episode_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.queuePodcastEpisode(episode_r12)); });
    i0.ɵɵtext(18, "\uFF0B");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "button", 145);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_119_Conditional_22_For_2_Template_button_click_19_listener() { const episode_r12 = i0.ɵɵrestoreView(_r11).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.setEpisodeListened(+episode_r12.id, !ctx_r1.isListened(episode_r12))); });
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const episode_r12 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵclassProp("listened", ctx_r1.isListened(episode_r12));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(episode_r12.artwork_url ? 2 : 3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.podcastForEpisode(episode_r12)?.title || "Podcast");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(episode_r12.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r1.podcastDate(episode_r12.published_at), " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.isListened(episode_r12) ? 11 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy() || ctx_r1.browserLoading());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "A\u00F1adir " + episode_r12.title + " a la cola");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.updatingEpisode() !== null)("title", ctx_r1.isListened(episode_r12) ? "Marcar como no escuchado" : "Marcar como escuchado");
    i0.ɵɵattribute("aria-label", (ctx_r1.isListened(episode_r12) ? "Marcar como no escuchado: " : "Marcar como escuchado: ") + episode_r12.title);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.isListened(episode_r12) ? "\u2713" : "\u25CB");
} }
function App_Conditional_4_Conditional_119_Conditional_22_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 146);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_119_Conditional_22_Conditional_3_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r13); const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.loadPodcastEpisodes(true)); });
    i0.ɵɵtext(1, "Mostrar m\u00E1s episodios \u2193");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_119_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 132);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_119_Conditional_22_For_2_Template, 21, 14, "article", 133, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, App_Conditional_4_Conditional_119_Conditional_22_Conditional_3_Template, 2, 0, "button", 134);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.latestEpisodes());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.podcastHasMore() && !ctx_r1.podcastLoading() ? 3 : -1);
} }
function App_Conditional_4_Conditional_119_Conditional_23_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 147);
    i0.ɵɵelement(1, "span", 148)(2, "span", 149)(3, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_119_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 130);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_119_Conditional_23_For_2_Template, 4, 0, "div", 147, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_119_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 99)(1, "div", 125)(2, "div")(3, "p", 10);
    i0.ɵɵtext(4, "PODCASTS \u00B7 NOVEDADES");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6, "Lo \u00FAltimo ");
    i0.ɵɵelementStart(7, "em");
    i0.ɵɵtext(8, "para escuchar.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10, "Los episodios m\u00E1s recientes de todos tus programas, en un solo lugar.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "button", 126);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_119_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r8); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openPodcasts()); });
    i0.ɵɵtext(12, "Mis programas \u2192");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "div", 127)(14, "div")(15, "span", 10);
    i0.ɵɵtext(16, "RECI\u00C9N PUBLICADOS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "h2");
    i0.ɵɵtext(18, "\u00DAltimos episodios");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "button", 128);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_119_Template_button_click_19_listener() { i0.ɵɵrestoreView(_r8); const ctx_r1 = i0.ɵɵnextContext(2); ctx_r1.latestUnheardOnly.set(!ctx_r1.latestUnheardOnly()); return i0.ɵɵresetView(ctx_r1.latestLimit.set(30)); });
    i0.ɵɵtext(20, "\u25C9 Solo sin escuchar");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(21, App_Conditional_4_Conditional_119_Conditional_21_Template, 10, 3, "div", 129);
    i0.ɵɵconditionalCreate(22, App_Conditional_4_Conditional_119_Conditional_22_Template, 4, 1);
    i0.ɵɵconditionalCreate(23, App_Conditional_4_Conditional_119_Conditional_23_Template, 3, 0, "div", 130);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(19);
    i0.ɵɵclassProp("active", ctx_r1.latestUnheardOnly());
    i0.ɵɵattribute("aria-pressed", ctx_r1.latestUnheardOnly());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(!ctx_r1.podcastLoading() && !ctx_r1.latestEpisodes().length ? 21 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.latestEpisodes().length ? 22 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.podcastLoading() ? 23 : -1);
} }
function App_Conditional_4_Conditional_120_Conditional_34_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 163);
    i0.ɵɵelement(1, "span", 148)(2, "span", 164)(3, "span", 165)(4, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_120_Conditional_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 161);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_120_Conditional_34_For_2_Template, 5, 0, "article", 163, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_120_Conditional_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 129)(1, "span");
    i0.ɵɵtext(2, "\u25C9");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4, "Tu pr\u00F3xima historia empieza aqu\u00ED");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "A\u00F1ade el feed RSS de un podcast para descubrir sus episodios.");
    i0.ɵɵelementEnd()();
} }
function App_Conditional_4_Conditional_120_Conditional_36_For_2_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 137);
} if (rf & 2) {
    const podcast_r16 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", podcast_r16.artwork_url, i0.ɵɵsanitizeUrl);
} }
function App_Conditional_4_Conditional_120_Conditional_36_For_2_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 93);
    i0.ɵɵtext(1, "\u25C9");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_120_Conditional_36_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 166)(1, "button", 167);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_120_Conditional_36_For_2_Template_button_click_1_listener() { const podcast_r16 = i0.ɵɵrestoreView(_r15).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.togglePodcast(podcast_r16)); });
    i0.ɵɵconditionalCreate(2, App_Conditional_4_Conditional_120_Conditional_36_For_2_Conditional_2_Template, 1, 1, "img", 137)(3, App_Conditional_4_Conditional_120_Conditional_36_For_2_Conditional_3_Template, 2, 0, "span", 93);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 168);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_120_Conditional_36_For_2_Template_button_click_4_listener() { const podcast_r16 = i0.ɵɵrestoreView(_r15).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.togglePodcast(podcast_r16)); });
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "span", 169);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 170);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_120_Conditional_36_For_2_Template_button_click_8_listener() { const podcast_r16 = i0.ɵɵrestoreView(_r15).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.togglePodcast(podcast_r16)); });
    i0.ɵɵtext(9, "Ver episodios ");
    i0.ɵɵelementStart(10, "span");
    i0.ɵɵtext(11, "\u2192");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "button", 171);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_120_Conditional_36_For_2_Template_button_click_12_listener() { const podcast_r16 = i0.ɵɵrestoreView(_r15).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.deletePodcast(podcast_r16)); });
    i0.ɵɵtext(13, "Eliminar");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const podcast_r16 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", "Ver episodios de " + podcast_r16.title);
    i0.ɵɵadvance();
    i0.ɵɵconditional(podcast_r16.artwork_url ? 2 : 3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(podcast_r16.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(podcast_r16.last_error ? "No se pudo actualizar el feed." : "Actualizado: " + (podcast_r16.updated_at ? ctx_r1.podcastDate(podcast_r16.updated_at) : "pendiente"));
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "Eliminar " + podcast_r16.title);
} }
function App_Conditional_4_Conditional_120_Conditional_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 162);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_120_Conditional_36_For_2_Template, 14, 6, "article", 166, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.podcasts());
} }
function App_Conditional_4_Conditional_120_Template(rf, ctx) { if (rf & 1) {
    const _r14 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 100)(1, "div", 151)(2, "div")(3, "p", 10);
    i0.ɵɵtext(4, "TU COLECCI\u00D3N \u00B7 PODCASTS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6, "Historias que ");
    i0.ɵɵelementStart(7, "em");
    i0.ɵɵtext(8, "te acompa\u00F1an.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10, "Tus programas y episodios, listos para escucharlos aqu\u00ED o a\u00F1adirlos a la cola de Alexa.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 152);
    i0.ɵɵtext(12, "\u25C9");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "form", 153);
    i0.ɵɵlistener("submit", function App_Conditional_4_Conditional_120_Template_form_submit_13_listener($event) { i0.ɵɵrestoreView(_r14); const ctx_r1 = i0.ɵɵnextContext(2); $event.preventDefault(); return i0.ɵɵresetView(ctx_r1.addPodcast()); });
    i0.ɵɵelementStart(14, "div")(15, "label", 154);
    i0.ɵɵtext(16, "A\u00F1ade un programa ");
    i0.ɵɵelementStart(17, "small");
    i0.ɵɵtext(18, "Pega la direcci\u00F3n HTTPS de su feed RSS");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "div", 155)(20, "input", 156);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function App_Conditional_4_Conditional_120_Template_input_ngModelChange_20_listener($event) { i0.ɵɵrestoreView(_r14); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.podcastUrl.set($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "button", 157);
    i0.ɵɵtext(22, "\uFF0B A\u00F1adir podcast");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(23, "div", 158)(24, "div")(25, "p", 10);
    i0.ɵɵtext(26, "TU BIBLIOTECA");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "h2");
    i0.ɵɵtext(28, "Programas");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(29, "div", 159)(30, "span");
    i0.ɵɵtext(31);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "button", 160);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_120_Template_button_click_32_listener() { i0.ɵɵrestoreView(_r14); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openPodcastLatest()); });
    i0.ɵɵtext(33, "\u00DAltimos episodios \u2192");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(34, App_Conditional_4_Conditional_120_Conditional_34_Template, 3, 0, "div", 161)(35, App_Conditional_4_Conditional_120_Conditional_35_Template, 7, 0, "div", 129);
    i0.ɵɵconditionalCreate(36, App_Conditional_4_Conditional_120_Conditional_36_Template, 3, 0, "div", 162);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(20);
    i0.ɵɵproperty("ngModel", ctx_r1.podcastUrl());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate1("", ctx_r1.podcasts().length, " en tu colecci\u00F3n");
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.podcastLoading() ? 34 : !ctx_r1.podcasts().length ? 35 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(!ctx_r1.podcastLoading() && ctx_r1.podcasts().length ? 36 : -1);
} }
function App_Conditional_4_Conditional_121_Conditional_3_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 147);
    i0.ɵɵelement(1, "span", 148)(2, "span", 149)(3, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_121_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 130);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_121_Conditional_3_For_2_Template, 4, 0, "div", 147, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_121_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No se encuentra este podcast.");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 112);
} if (rf & 2) {
    const podcast_r18 = i0.ɵɵnextContext(2).$implicit;
    i0.ɵɵproperty("src", podcast_r18.artwork_url, i0.ɵɵsanitizeUrl);
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, " \u25C9 ");
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_For_2_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 141);
    i0.ɵɵtext(1, "\u2713 Escuchado");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r19 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 177)(1, "div")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵconditionalCreate(6, App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_For_2_Conditional_6_Template, 2, 0, "span", 141);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 145);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_For_2_Template_button_click_7_listener() { const episode_r20 = i0.ɵɵrestoreView(_r19).$implicit; const ctx_r1 = i0.ɵɵnextContext(7); return i0.ɵɵresetView(ctx_r1.setEpisodeListened(+episode_r20.id, !ctx_r1.isListened(episode_r20))); });
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 143);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_For_2_Template_button_click_9_listener() { const episode_r20 = i0.ɵɵrestoreView(_r19).$implicit; const ctx_r1 = i0.ɵɵnextContext(7); return i0.ɵɵresetView(ctx_r1.playPodcastInBrowser(episode_r20)); });
    i0.ɵɵtext(10, "\u25B6 Escuchar aqu\u00ED");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 179);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_For_2_Template_button_click_11_listener() { const episode_r20 = i0.ɵɵrestoreView(_r19).$implicit; const ctx_r1 = i0.ɵɵnextContext(7); return i0.ɵɵresetView(ctx_r1.queuePodcastEpisode(episode_r20)); });
    i0.ɵɵtext(12, "\uFF0B A la cola");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const episode_r20 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(7);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(episode_r20.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r1.podcastDate(episode_r20.published_at), " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.isListened(episode_r20) ? 6 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.updatingEpisode() !== null)("title", ctx_r1.isListened(episode_r20) ? "Marcar como no escuchado" : "Marcar como escuchado");
    i0.ɵɵattribute("aria-label", (ctx_r1.isListened(episode_r20) ? "Marcar como no escuchado: " : "Marcar como escuchado: ") + episode_r20.title);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.isListened(episode_r20) ? "\u2713" : "\u25CB");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy() || ctx_r1.browserLoading());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_ForEmpty_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 178);
    i0.ɵɵtext(1, "Este programa a\u00FAn no tiene episodios disponibles.");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 146);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_Conditional_4_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r21); const ctx_r1 = i0.ɵɵnextContext(7); return i0.ɵɵresetView(ctx_r1.loadPodcastEpisodes(true)); });
    i0.ɵɵtext(1, "Mostrar m\u00E1s episodios \u2193");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_Conditional_5_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 147);
    i0.ɵɵelement(1, "span", 148)(2, "span", 149)(3, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 130);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_Conditional_5_For_2_Template, 4, 0, "div", 147, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(7);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 176);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_For_2_Template, 13, 9, "div", 177, _forTrack0, false, App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_ForEmpty_3_Template, 2, 0, "p", 178);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_Conditional_4_Template, 2, 0, "button", 134);
    i0.ɵɵconditionalCreate(5, App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_Conditional_5_Template, 3, 0, "div", 130);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(6);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.podcastEpisodes());
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.podcastHasMore() && !ctx_r1.podcastLoading() ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.podcastLoading() ? 5 : -1);
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 172)(1, "div", 173)(2, "div", 174);
    i0.ɵɵconditionalCreate(3, App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_3_Template, 1, 1, "img", 112)(4, App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_4_Template, 1, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 175)(6, "span", 10);
    i0.ɵɵtext(7, "PODCAST");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "h1");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(10, App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Conditional_10_Template, 6, 3, "div", 176);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const podcast_r18 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(podcast_r18.artwork_url ? 3 : 4);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(podcast_r18.title);
    i0.ɵɵadvance();
    i0.ɵɵconditional(true ? 10 : -1);
} }
function App_Conditional_4_Conditional_121_Conditional_5_For_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, App_Conditional_4_Conditional_121_Conditional_5_For_1_Conditional_0_Template, 11, 3, "article", 172);
} if (rf & 2) {
    const podcast_r18 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵconditional(+podcast_r18.id === ctx_r1.selectedPodcast() ? 0 : -1);
} }
function App_Conditional_4_Conditional_121_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵrepeaterCreate(0, App_Conditional_4_Conditional_121_Conditional_5_For_1_Template, 1, 1, null, null, _forTrack0);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵrepeater(ctx_r1.podcasts());
} }
function App_Conditional_4_Conditional_121_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 100)(1, "button", 64);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_121_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openPodcasts()); });
    i0.ɵɵtext(2, "\u2190 Mis programas");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, App_Conditional_4_Conditional_121_Conditional_3_Template, 3, 0, "div", 130);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_121_Conditional_4_Template, 2, 0, "p");
    i0.ɵɵconditionalCreate(5, App_Conditional_4_Conditional_121_Conditional_5_Template, 2, 0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.podcastLoading() && !ctx_r1.podcastEpisodes().length ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.podcastLoading() && !ctx_r1.podcasts().length ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.podcasts().length && (!ctx_r1.podcastLoading() || ctx_r1.podcastEpisodes().length) ? 5 : -1);
} }
function App_Conditional_4_Conditional_122_Conditional_36_Template(rf, ctx) { if (rf & 1) {
    const _r23 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 186)(1, "div", 189)(2, "span");
    i0.ɵɵtext(3, "\u2315");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "h2");
    i0.ɵɵtext(5, "Tu biblioteca te espera.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7, "Escribe al menos dos letras para buscar.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 190)(9, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_36_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r23); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.onQueryChange("favoritas")); });
    i0.ɵɵtext(10, "favoritas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_36_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r23); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.onQueryChange("rock")); });
    i0.ɵɵtext(12, "rock");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_36_Template_button_click_13_listener() { i0.ɵɵrestoreView(_r23); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.onQueryChange("\u00FAltimos")); });
    i0.ɵɵtext(14, "\u00FAltimos");
    i0.ɵɵelementEnd()()();
} }
function App_Conditional_4_Conditional_122_Conditional_37_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 147);
    i0.ɵɵelement(1, "span", 148)(2, "span", 149)(3, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_122_Conditional_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 187);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_122_Conditional_37_For_2_Template, 4, 0, "div", 147, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_122_Conditional_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 188)(1, "div", 191);
    i0.ɵɵtext(2, "\u266B");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h2");
    i0.ɵɵtext(4, "No encontramos coincidencias.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "Prueba con otro t\u00EDtulo, artista o \u00E1lbum.");
    i0.ɵɵelementEnd()();
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    const _r24 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 198);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_6_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.addTracks(ctx_r1.searchTracks().map(track => track.id))); });
    i0.ɵɵelementStart(1, "span");
    i0.ɵɵtext(2, "\uFF0B");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3, " A\u00F1adir visibles a la cola");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const entity_r25 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", entity_r25.artwork_url, i0.ɵɵsanitizeUrl)("alt", entity_r25.name);
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(6);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.searchType() === "artist" ? "\u266B" : ctx_r1.searchType() === "album" ? "\u25C9" : ctx_r1.searchType() === "playlist" ? "\u224B" : "\u2727", " ");
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r28 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r28); const entity_r25 = i0.ɵɵnextContext(3).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addArtistNext(entity_r25)); });
    i0.ɵɵtext(1, "A\u00F1adir a continuaci\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_1_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r28); const entity_r25 = i0.ɵɵnextContext(3).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addArtistLast(entity_r25)); });
    i0.ɵɵtext(3, "A\u00F1adir la \u00FAltima");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_1_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r28); const entity_r25 = i0.ɵɵnextContext(3).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.playArtist(entity_r25)); });
    i0.ɵɵtext(5, "Sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_1_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r28); const entity_r25 = i0.ɵɵnextContext(3).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.openAlbums(entity_r25)); });
    i0.ɵɵtext(7, "Ver artista");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(8);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r29 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r29); const entity_r25 = i0.ɵɵnextContext(3).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addAlbumNext(entity_r25)); });
    i0.ɵɵtext(1, "A\u00F1adir a continuaci\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_2_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r29); const entity_r25 = i0.ɵɵnextContext(3).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addAlbumLast(entity_r25)); });
    i0.ɵɵtext(3, "A\u00F1adir la \u00FAltima");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_2_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r29); const entity_r25 = i0.ɵɵnextContext(3).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.playAlbum(entity_r25)); });
    i0.ɵɵtext(5, "Sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_2_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r29); const entity_r25 = i0.ɵɵnextContext(3).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.openAlbum(entity_r25)); });
    i0.ɵɵtext(7, "Ver disco");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(8);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    const _r27 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 210);
    i0.ɵɵconditionalCreate(1, App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_1_Template, 8, 3)(2, App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Conditional_2_Template, 8, 3);
    i0.ɵɵelementStart(3, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r27); const entity_r25 = i0.ɵɵnextContext(2).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.toggleEntityRandom(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25, "exclude_random")); });
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r27); const entity_r25 = i0.ɵɵnextContext(2).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.toggleEntityRandom(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25, "exclude_group_random")); });
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const entity_r25 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.searchType() === "artist" ? 1 : 2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.isExcluded(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id, "exclude_random") ? "Incluir en aleatorio" : "Excluir de aleatorio");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.isExcluded(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id, "exclude_group_random") ? "Incluir en grupo aleatorio" : "Excluir de grupo aleatorio");
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r26 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 204);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r26); const entity_r25 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.playEntity(entity_r25)); });
    i0.ɵɵtext(1, "\u25B6 ");
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "Reproducir \u00B7 sustituir cola");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "div", 205)(5, "button", 206);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r26); const entity_r25 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.toggleRandomPreference(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id, "exclude_group_random")); });
    i0.ɵɵtext(6, "\uD83D\uDDD1 Excluir Grupo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 207);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r26); const entity_r25 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.toggleRandomPreference(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id, "exclude_random")); });
    i0.ɵɵtext(8, "\uD83D\uDDD1 Excluir Aleatorio");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 208)(10, "button", 209);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Template_button_click_10_listener() { i0.ɵɵrestoreView(_r26); const entity_r25 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.toggleActionMenu(ctx_r1.entityMenuKey(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id))); });
    i0.ɵɵtext(11, "\u2630");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(12, App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Conditional_12_Template, 7, 3, "div", 210);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const entity_r25 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "Reproducir " + entity_r25.name + " y sustituir toda la cola de Alexa");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("flag-active", ctx_r1.isExcluded(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id, "exclude_group_random"));
    i0.ɵɵattribute("aria-pressed", ctx_r1.isExcluded(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id, "exclude_group_random"));
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("flag-active", ctx_r1.isExcluded(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id, "exclude_random"));
    i0.ɵɵattribute("aria-pressed", ctx_r1.isExcluded(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id, "exclude_random"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "M\u00E1s opciones para " + entity_r25.name)("aria-expanded", ctx_r1.openActionMenuId() === ctx_r1.entityMenuKey(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.openActionMenuId() === ctx_r1.entityMenuKey(ctx_r1.searchType() === "artist" ? "artist" : "album", entity_r25.id) ? 12 : -1);
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r30 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 213);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r30); const entity_r25 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.openAlbums(entity_r25)); });
    i0.ɵɵtext(1, "Canciones ");
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "\u2192");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const entity_r25 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵariaProperty("aria-label", i0.ɵɵinterpolate1("Ver canciones de ", entity_r25.name));
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    const _r31 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 213);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_11_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r31); const entity_r25 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.openAlbum(entity_r25)); });
    i0.ɵɵtext(1, "Ver \u00E1lbum ");
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "\u2192");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const entity_r25 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵariaProperty("aria-label", i0.ɵɵinterpolate1("Ver canciones de ", entity_r25.name));
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 199)(1, "span", 200);
    i0.ɵɵconditionalCreate(2, App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_2_Template, 1, 2, "img", 201)(3, App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_3_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 202)(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "span");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(9, App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_9_Template, 13, 12);
    i0.ɵɵconditionalCreate(10, App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_10_Template, 4, 2, "button", 203)(11, App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Conditional_11_Template, 4, 2, "button", 203);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const entity_r25 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(entity_r25.artwork_url ? 2 : 3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(entity_r25.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", entity_r25.track_count ?? 0, " ", entity_r25.track_count === 1 ? "canci\u00F3n" : "canciones");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.searchType() === "artist" || ctx_r1.searchType() === "album" ? 9 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.searchType() === "artist" ? 10 : ctx_r1.searchType() === "album" ? 11 : -1);
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 194);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_For_2_Template, 12, 6, "article", 199, _forTrack1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.searchEntities());
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const track_r33 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", track_r33.artwork_url, i0.ɵɵsanitizeUrl)("alt", "Car\u00E1tula de " + track_r33.album);
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u266B");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r35 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Conditional_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r35); const track_r33 = i0.ɵɵnextContext(2).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.openTrackArtist(track_r33)); });
    i0.ɵɵtext(1, "Ver artista");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r36 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Conditional_8_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r36); const track_r33 = i0.ɵɵnextContext(2).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.openTrackAlbum(track_r33)); });
    i0.ɵɵtext(1, "Ver disco");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    const _r34 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 210)(1, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r34); const track_r33 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addTrackNext(track_r33)); });
    i0.ɵɵtext(2, "A\u00F1adir a continuaci\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r34); const track_r33 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addTrackLast(track_r33)); });
    i0.ɵɵtext(4, "A\u00F1adir la \u00FAltima");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r34); const track_r33 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.replaceQueueWithTrack(track_r33)); });
    i0.ɵɵtext(6, "Sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(7, App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Conditional_7_Template, 2, 0, "button", 222);
    i0.ɵɵconditionalCreate(8, App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Conditional_8_Template, 2, 0, "button", 222);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const track_r33 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(track_r33.artist_id ? 7 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(track_r33.album_id ? 8 : -1);
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r32 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 214)(1, "span", 215);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 216);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_4_Template, 1, 2, "img", 201)(5, App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_5_Template, 2, 0, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 202)(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "span", 217);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "span", 218);
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 219)(16, "button", 206);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Template_button_click_16_listener() { const track_r33 = i0.ɵɵrestoreView(_r32).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.toggleRandomPreference("track", track_r33.id, "exclude_group_random")); });
    i0.ɵɵtext(17, "\uD83D\uDDD1G");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "button", 207);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Template_button_click_18_listener() { const track_r33 = i0.ɵɵrestoreView(_r32).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.toggleRandomPreference("track", track_r33.id, "exclude_random")); });
    i0.ɵɵtext(19, "\uD83D\uDDD1A");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "button", 220);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Template_button_click_20_listener() { const track_r33 = i0.ɵɵrestoreView(_r32).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.playTrack(track_r33)); });
    i0.ɵɵtext(21, "\u25B6");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "div", 221)(23, "button", 209);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Template_button_click_23_listener() { const track_r33 = i0.ɵɵrestoreView(_r32).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.toggleActionMenu("track:" + track_r33.id)); });
    i0.ɵɵtext(24, "\u2630");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(25, App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Conditional_25_Template, 9, 5, "div", 210);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const track_r33 = ctx.$implicit;
    const ɵ$index_1046_r37 = ctx.$index;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate((ɵ$index_1046_r37 + 1).toString().padStart(2, "0"));
    i0.ɵɵadvance();
    i0.ɵɵclassMap("cover-art " + ctx_r1.albumArt(track_r33));
    i0.ɵɵadvance();
    i0.ɵɵconditional(track_r33.artwork_url ? 4 : 5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(track_r33.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(track_r33.artist || "Artista desconocido");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(track_r33.album || "\u2014");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.duration(track_r33.duration));
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("flag-active", ctx_r1.isExcluded("track", track_r33.id, "exclude_group_random"));
    i0.ɵɵattribute("aria-pressed", ctx_r1.isExcluded("track", track_r33.id, "exclude_group_random"))("aria-label", "No contar " + track_r33.title + " en Grupo aleatorio");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("flag-active", ctx_r1.isExcluded("track", track_r33.id, "exclude_random"));
    i0.ɵɵattribute("aria-pressed", ctx_r1.isExcluded("track", track_r33.id, "exclude_random"))("aria-label", "No contar " + track_r33.title + " en Aleatorio");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "A\u00F1adir " + track_r33.title + " a Alexa");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "M\u00E1s opciones para " + track_r33.title)("aria-expanded", ctx_r1.openActionMenuId() === "track:" + track_r33.id);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.openActionMenuId() === "track:" + track_r33.id ? 25 : -1);
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 195);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_For_2_Template, 26, 22, "article", 214, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.searchTracks());
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_9_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 147);
    i0.ɵɵelement(1, "span", 148)(2, "span", 149)(3, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 196);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_122_Conditional_39_Conditional_9_For_2_Template, 4, 0, "div", 147, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards.slice(0, 3));
} }
function App_Conditional_4_Conditional_122_Conditional_39_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r38 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 223);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Conditional_39_Conditional_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r38); const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.search(true)); });
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "\u2193");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Cargar m\u00E1s ", ctx_r1.resultCountLabel(), " ");
} }
function App_Conditional_4_Conditional_122_Conditional_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 192)(1, "div")(2, "span", 10);
    i0.ɵɵtext(3, "RESULTADOS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h2");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(6, App_Conditional_4_Conditional_122_Conditional_39_Conditional_6_Template, 4, 1, "button", 193);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(7, App_Conditional_4_Conditional_122_Conditional_39_Conditional_7_Template, 3, 0, "div", 194)(8, App_Conditional_4_Conditional_122_Conditional_39_Conditional_8_Template, 3, 0, "div", 195);
    i0.ɵɵconditionalCreate(9, App_Conditional_4_Conditional_122_Conditional_39_Conditional_9_Template, 3, 0, "div", 196)(10, App_Conditional_4_Conditional_122_Conditional_39_Conditional_10_Template, 4, 1, "button", 197);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("", ctx_r1.searchTotal(), " ", ctx_r1.resultCountLabel());
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.searchTracks().length ? 6 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.searchType() === "artist" || ctx_r1.searchType() === "album" || ctx_r1.searchType() === "playlist" || ctx_r1.searchType() === "genre" ? 7 : 8);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.searchLoading() ? 9 : ctx_r1.searchOffset() < ctx_r1.searchTotal() ? 10 : -1);
} }
function App_Conditional_4_Conditional_122_Template(rf, ctx) { if (rf & 1) {
    const _r22 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 101)(1, "div", 180)(2, "div")(3, "p", 10);
    i0.ɵɵtext(4, "IBROADCAST \u00B7 TU BIBLIOTECA");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6, "Encuentra tu ");
    i0.ɵɵelementStart(7, "em");
    i0.ɵɵtext(8, "pr\u00F3xima canci\u00F3n.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10, "Busca por t\u00EDtulo, artista, \u00E1lbum o g\u00E9nero.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 181)(12, "span");
    i0.ɵɵtext(13, "\u266B");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(14, "i")(15, "b");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "div", 182)(17, "span", 183);
    i0.ɵɵtext(18, "\u2315");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "input", 184, 1);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function App_Conditional_4_Conditional_122_Template_input_ngModelChange_19_listener($event) { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.onQueryChange($event)); })("keydown.enter", function App_Conditional_4_Conditional_122_Template_input_keydown_enter_19_listener($event) { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.searchOnEnter($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "kbd");
    i0.ɵɵtext(22, "\u2318 K");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "div", 185)(24, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Template_button_click_24_listener() { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.setSearchType("all")); });
    i0.ɵɵtext(25, "Todo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Template_button_click_26_listener() { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.setSearchType("track")); });
    i0.ɵɵtext(27, "Canciones");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Template_button_click_28_listener() { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.setSearchType("artist")); });
    i0.ɵɵtext(29, "Artistas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Template_button_click_30_listener() { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.setSearchType("album")); });
    i0.ɵɵtext(31, "\u00C1lbumes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Template_button_click_32_listener() { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.setSearchType("playlist")); });
    i0.ɵɵtext(33, "Playlists");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_122_Template_button_click_34_listener() { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.setSearchType("genre")); });
    i0.ɵɵtext(35, "G\u00E9neros");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(36, App_Conditional_4_Conditional_122_Conditional_36_Template, 15, 0, "div", 186)(37, App_Conditional_4_Conditional_122_Conditional_37_Template, 3, 0, "div", 187)(38, App_Conditional_4_Conditional_122_Conditional_38_Template, 7, 0, "div", 188)(39, App_Conditional_4_Conditional_122_Conditional_39_Template, 11, 5);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(19);
    i0.ɵɵproperty("ngModel", ctx_r1.query());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("selected", ctx_r1.searchType() === "all");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("selected", ctx_r1.searchType() === "track");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("selected", ctx_r1.searchType() === "artist");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("selected", ctx_r1.searchType() === "album");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("selected", ctx_r1.searchType() === "playlist");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("selected", ctx_r1.searchType() === "genre");
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.query().trim().length < 2 ? 36 : ctx_r1.searchLoading() && !ctx_r1.hasSearchResults() ? 37 : !ctx_r1.hasSearchResults() ? 38 : 39);
} }
function App_Conditional_4_Conditional_123_Conditional_18_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 230);
    i0.ɵɵelement(1, "span", 231)(2, "span", 164)(3, "span", 165)(4, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_123_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 228);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_123_Conditional_18_For_2_Template, 5, 0, "article", 230, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_123_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 188)(1, "h2");
    i0.ɵɵtext(2, "No hay artistas para mostrar.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Prueba otra b\u00FAsqueda en tu biblioteca.");
    i0.ɵɵelementEnd()();
} }
function App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r42 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 210)(1, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_4_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r42); const artist_r41 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.addArtistNext(artist_r41)); });
    i0.ɵɵtext(2, "A\u00F1adir a continuaci\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_4_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r42); const artist_r41 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.addArtistLast(artist_r41)); });
    i0.ɵɵtext(4, "A\u00F1adir la \u00FAltima");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_4_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r42); const artist_r41 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playArtist(artist_r41)); });
    i0.ɵɵtext(6, "Sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_4_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r42); const artist_r41 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbums(artist_r41)); });
    i0.ɵɵtext(8, "Ver artista");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_4_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r42); const artist_r41 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleEntityRandom("artist", artist_r41, "exclude_random")); });
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_4_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r42); const artist_r41 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleEntityRandom("artist", artist_r41, "exclude_group_random")); });
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const artist_r41 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.isExcluded("artist", artist_r41.id, "exclude_random") ? "Incluir en aleatorio" : "Excluir de aleatorio");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.isExcluded("artist", artist_r41.id, "exclude_group_random") ? "Incluir en grupo aleatorio" : "Excluir de grupo aleatorio");
} }
function App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const artist_r41 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", artist_r41.artwork_url, i0.ɵɵsanitizeUrl)("alt", artist_r41.name);
} }
function App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const artist_r41 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵtextInterpolate1(" ", artist_r41.name.charAt(0).toUpperCase(), " ");
} }
function App_Conditional_4_Conditional_123_Conditional_20_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r40 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 232)(1, "div", 233)(2, "button", 209);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Template_button_click_2_listener() { const artist_r41 = i0.ɵɵrestoreView(_r40).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleActionMenu(ctx_r1.entityMenuKey("artist", artist_r41.id))); });
    i0.ɵɵtext(3, "\u2630");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_4_Template, 13, 5, "div", 210);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 234);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Template_button_click_5_listener() { const artist_r41 = i0.ɵɵrestoreView(_r40).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbums(artist_r41)); });
    i0.ɵɵconditionalCreate(6, App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_6_Template, 1, 2, "img", 201)(7, App_Conditional_4_Conditional_123_Conditional_20_For_2_Conditional_7_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 235);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Template_button_click_8_listener() { const artist_r41 = i0.ɵɵrestoreView(_r40).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbums(artist_r41)); });
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "span", 236);
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 237);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Template_button_click_12_listener() { const artist_r41 = i0.ɵɵrestoreView(_r40).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playArtist(artist_r41)); });
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div", 238)(15, "button", 206);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Template_button_click_15_listener() { const artist_r41 = i0.ɵɵrestoreView(_r40).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleRandomPreference("artist", artist_r41.id, "exclude_group_random")); });
    i0.ɵɵtext(16, "\uD83D\uDDD1 Excluir Grupo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "button", 207);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_123_Conditional_20_For_2_Template_button_click_17_listener() { const artist_r41 = i0.ɵɵrestoreView(_r40).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleRandomPreference("artist", artist_r41.id, "exclude_random")); });
    i0.ɵɵtext(18, "\uD83D\uDDD1 Excluir Aleatorio");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const artist_r41 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "M\u00E1s opciones para " + artist_r41.name)("aria-expanded", ctx_r1.openActionMenuId() === ctx_r1.entityMenuKey("artist", artist_r41.id));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.openActionMenuId() === ctx_r1.entityMenuKey("artist", artist_r41.id) ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("artist-avatar " + ctx_r1.entityArt(artist_r41));
    i0.ɵɵattribute("aria-label", "Ver \u00E1lbumes de " + artist_r41.name);
    i0.ɵɵadvance();
    i0.ɵɵconditional(artist_r41.artwork_url ? 6 : 7);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(artist_r41.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", artist_r41.track_count ?? 0, " canciones de \u00E1lbumes");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "Reproducir " + artist_r41.name + " y sustituir toda la cola de Alexa");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.busy() ? "Preparando\u2026" : "\u25B6 Reproducir \u00B7 sustituir cola");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("flag-active", ctx_r1.isExcluded("artist", artist_r41.id, "exclude_group_random"));
    i0.ɵɵattribute("aria-pressed", ctx_r1.isExcluded("artist", artist_r41.id, "exclude_group_random"));
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("flag-active", ctx_r1.isExcluded("artist", artist_r41.id, "exclude_random"));
    i0.ɵɵattribute("aria-pressed", ctx_r1.isExcluded("artist", artist_r41.id, "exclude_random"));
} }
function App_Conditional_4_Conditional_123_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 229);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_123_Conditional_20_For_2_Template, 19, 19, "article", 232, _forTrack1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.artists());
} }
function App_Conditional_4_Conditional_123_Template(rf, ctx) { if (rf & 1) {
    const _r39 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 102)(1, "div", 224)(2, "div")(3, "p", 10);
    i0.ɵɵtext(4, "TU COLECCI\u00D3N \u00B7 ARTISTAS DE \u00C1LBUMES");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6, "Artistas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8, "Explora las voces detr\u00E1s de tus \u00E1lbumes y reproduce su colecci\u00F3n completa en Alexa.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 225)(10, "span");
    i0.ɵɵtext(11, "RESULTADOS VISIBLES");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "strong");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(14, "div", 226)(15, "span");
    i0.ɵɵtext(16, "\u2315");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "input", 227);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function App_Conditional_4_Conditional_123_Template_input_ngModelChange_17_listener($event) { i0.ɵɵrestoreView(_r39); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.filterLibrary($event)); })("keydown.enter", function App_Conditional_4_Conditional_123_Template_input_keydown_enter_17_listener() { i0.ɵɵrestoreView(_r39); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.filterLibrary(ctx_r1.libraryQuery(), true)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(18, App_Conditional_4_Conditional_123_Conditional_18_Template, 3, 0, "div", 228)(19, App_Conditional_4_Conditional_123_Conditional_19_Template, 5, 0, "div", 188)(20, App_Conditional_4_Conditional_123_Conditional_20_Template, 3, 0, "div", 229);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(13);
    i0.ɵɵtextInterpolate(ctx_r1.artists().length);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngModel", ctx_r1.libraryQuery());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.artistsLoading() ? 18 : !ctx_r1.artists().length ? 19 : 20);
} }
function App_Conditional_4_Conditional_124_Conditional_1_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("src", ctx_r1.selectedArtist().artwork_url, i0.ɵɵsanitizeUrl)("alt", ctx_r1.selectedArtist().name);
} }
function App_Conditional_4_Conditional_124_Conditional_1_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.selectedArtist().name.charAt(0).toUpperCase());
} }
function App_Conditional_4_Conditional_124_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r44 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 239)(1, "div", 245);
    i0.ɵɵconditionalCreate(2, App_Conditional_4_Conditional_124_Conditional_1_Conditional_2_Template, 1, 2, "img", 201)(3, App_Conditional_4_Conditional_124_Conditional_1_Conditional_3_Template, 2, 1, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 246)(5, "p", 10);
    i0.ɵɵtext(6, "ARTISTA DE \u00C1LBUMES");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "h1");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 247)(12, "button", 248);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_1_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r44); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.playArtist(ctx_r1.selectedArtist())); });
    i0.ɵɵtext(13, "\u25B6 Reproducir y sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 249);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_1_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r44); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.openArtists()); });
    i0.ɵɵtext(15, "\u2190 Todos los artistas");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "div", 250);
    i0.ɵɵtext(17, "\u266B");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("spotlight-art " + ctx_r1.entityArt(ctx_r1.selectedArtist()));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.selectedArtist().artwork_url ? 2 : 3);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.selectedArtist().name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r1.selectedArtist().track_count ?? 0, " canciones \u00B7 ", ctx_r1.albums().length, " \u00E1lbumes en tu biblioteca");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function App_Conditional_4_Conditional_124_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 240)(1, "div")(2, "p", 10);
    i0.ɵɵtext(3, "TU COLECCI\u00D3N \u00B7 DISCOS COMPLETOS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h1");
    i0.ɵɵtext(5, "\u00C1lbumes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7, "Recorre tus discos y reemplaza la cola de Alexa con el \u00E1lbum que te apetezca.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "div", 225)(9, "span");
    i0.ɵɵtext(10, "RESULTADOS VISIBLES");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "strong");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(12);
    i0.ɵɵtextInterpolate(ctx_r1.albums().length);
} }
function App_Conditional_4_Conditional_124_Conditional_7_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 163);
    i0.ɵɵelement(1, "span", 148)(2, "span", 164)(3, "span", 165)(4, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_124_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 242);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_124_Conditional_7_For_2_Template, 5, 0, "article", 163, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_124_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 188)(1, "h2");
    i0.ɵɵtext(2, "No hay \u00E1lbumes para mostrar.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Prueba otra b\u00FAsqueda en tu biblioteca.");
    i0.ɵɵelementEnd()();
} }
function App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r47 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 210)(1, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_4_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r47); const album_r46 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.addAlbumNext(album_r46)); });
    i0.ɵɵtext(2, "A\u00F1adir a continuaci\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_4_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r47); const album_r46 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.addAlbumLast(album_r46)); });
    i0.ɵɵtext(4, "A\u00F1adir la \u00FAltima");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_4_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r47); const album_r46 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playAlbum(album_r46)); });
    i0.ɵɵtext(6, "Sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_4_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r47); const album_r46 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbum(album_r46)); });
    i0.ɵɵtext(8, "Ver disco");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_4_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r47); const album_r46 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleEntityRandom("album", album_r46, "exclude_random")); });
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_4_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r47); const album_r46 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleEntityRandom("album", album_r46, "exclude_group_random")); });
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const album_r46 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.isExcluded("album", album_r46.id, "exclude_random") ? "Incluir en aleatorio" : "Excluir de aleatorio");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.isExcluded("album", album_r46.id, "exclude_group_random") ? "Incluir en grupo aleatorio" : "Excluir de grupo aleatorio");
} }
function App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const album_r46 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", album_r46.artwork_url, i0.ɵɵsanitizeUrl)("alt", "Car\u00E1tula de " + album_r46.name);
} }
function App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const album_r46 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(album_r46.name.charAt(0).toUpperCase());
} }
function App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const album_r46 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵtextInterpolate1(" \u00B7 ", album_r46.year, " ");
} }
function App_Conditional_4_Conditional_124_Conditional_9_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r45 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 251)(1, "div", 233)(2, "button", 209);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Template_button_click_2_listener() { const album_r46 = i0.ɵɵrestoreView(_r45).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleActionMenu(ctx_r1.entityMenuKey("album", album_r46.id))); });
    i0.ɵɵtext(3, "\u2630");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_4_Template, 13, 5, "div", 210);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 252);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Template_button_click_5_listener() { const album_r46 = i0.ɵɵrestoreView(_r45).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbum(album_r46)); });
    i0.ɵɵconditionalCreate(6, App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_6_Template, 1, 2, "img", 201)(7, App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_7_Template, 2, 1, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 168);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Template_button_click_8_listener() { const album_r46 = i0.ɵɵrestoreView(_r45).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbum(album_r46)); });
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "span");
    i0.ɵɵtext(11);
    i0.ɵɵconditionalCreate(12, App_Conditional_4_Conditional_124_Conditional_9_For_2_Conditional_12_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "small");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "button", 170);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Template_button_click_15_listener() { const album_r46 = i0.ɵɵrestoreView(_r45).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbum(album_r46)); });
    i0.ɵɵtext(16, "Ver canciones ");
    i0.ɵɵelementStart(17, "span");
    i0.ɵɵtext(18, "\u2192");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "button", 237);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Template_button_click_19_listener() { const album_r46 = i0.ɵɵrestoreView(_r45).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playAlbum(album_r46)); });
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "div", 205)(22, "button", 206);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Template_button_click_22_listener() { const album_r46 = i0.ɵɵrestoreView(_r45).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleRandomPreference("album", album_r46.id, "exclude_group_random")); });
    i0.ɵɵtext(23, "\uD83D\uDDD1 Excluir Grupo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "button", 207);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_9_For_2_Template_button_click_24_listener() { const album_r46 = i0.ɵɵrestoreView(_r45).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleRandomPreference("album", album_r46.id, "exclude_random")); });
    i0.ɵɵtext(25, "\uD83D\uDDD1 Excluir Aleatorio");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const album_r46 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "M\u00E1s opciones para " + album_r46.name)("aria-expanded", ctx_r1.openActionMenuId() === ctx_r1.entityMenuKey("album", album_r46.id));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.openActionMenuId() === ctx_r1.entityMenuKey("album", album_r46.id) ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("album-cover " + ctx_r1.entityArt(album_r46));
    i0.ɵɵattribute("aria-label", "Ver canciones de " + album_r46.name);
    i0.ɵɵadvance();
    i0.ɵɵconditional(album_r46.artwork_url ? 6 : 7);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(album_r46.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(album_r46.artist || "Artista desconocido");
    i0.ɵɵadvance();
    i0.ɵɵconditional(album_r46.year ? 12 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", album_r46.track_count ?? 0, " canciones");
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "Reproducir " + album_r46.name + " y sustituir toda la cola de Alexa");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.busy() ? "Preparando\u2026" : "\u25B6 Reproducir \u00B7 sustituir cola");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("flag-active", ctx_r1.isExcluded("album", album_r46.id, "exclude_group_random"));
    i0.ɵɵattribute("aria-pressed", ctx_r1.isExcluded("album", album_r46.id, "exclude_group_random"));
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("flag-active", ctx_r1.isExcluded("album", album_r46.id, "exclude_random"));
    i0.ɵɵattribute("aria-pressed", ctx_r1.isExcluded("album", album_r46.id, "exclude_random"));
} }
function App_Conditional_4_Conditional_124_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 243);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_124_Conditional_9_For_2_Template, 26, 21, "article", 251, _forTrack1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.albums());
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r48 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_10_Conditional_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r48); const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleAllArtistTracks()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3, "\u2192");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", ctx_r1.showAllArtistTracks() ? "Ver menos" : "Ver todo", " ");
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_8_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 147);
    i0.ɵɵelement(1, "span", 148)(2, "span", 149)(3, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 254);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_124_Conditional_10_Conditional_8_For_2_Template, 4, 0, "div", 147, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 255);
    i0.ɵɵtext(1, "No encontramos canciones para este artista.");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const track_r50 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", track_r50.artwork_url, i0.ɵɵsanitizeUrl)("alt", "Car\u00E1tula de " + track_r50.album);
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u266B");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r52 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Conditional_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r52); const track_r50 = i0.ɵɵnextContext(2).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.openTrackArtist(track_r50)); });
    i0.ɵɵtext(1, "Ver artista");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r53 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Conditional_8_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r53); const track_r50 = i0.ɵɵnextContext(2).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.openTrackAlbum(track_r50)); });
    i0.ɵɵtext(1, "Ver disco");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    const _r51 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 210)(1, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r51); const track_r50 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addTrackNext(track_r50)); });
    i0.ɵɵtext(2, "A\u00F1adir a continuaci\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r51); const track_r50 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addTrackLast(track_r50)); });
    i0.ɵɵtext(4, "A\u00F1adir la \u00FAltima");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r51); const track_r50 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.replaceQueueWithTrack(track_r50)); });
    i0.ɵɵtext(6, "Sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(7, App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Conditional_7_Template, 2, 0, "button", 222);
    i0.ɵɵconditionalCreate(8, App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Conditional_8_Template, 2, 0, "button", 222);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const track_r50 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(track_r50.artist_id ? 7 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(track_r50.album_id ? 8 : -1);
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r49 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 214)(1, "span", 215);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 216);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_4_Template, 1, 2, "img", 201)(5, App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_5_Template, 2, 0, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 202)(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "span", 218);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "button", 257);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Template_button_click_13_listener() { const track_r50 = i0.ɵɵrestoreView(_r49).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addTrack(track_r50)); });
    i0.ɵɵtext(14, "\uFF0B");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 221)(16, "button", 209);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Template_button_click_16_listener() { const track_r50 = i0.ɵɵrestoreView(_r49).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.toggleActionMenu("track:" + track_r50.id)); });
    i0.ɵɵtext(17, "\u2630");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(18, App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Conditional_18_Template, 9, 5, "div", 210);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const track_r50 = ctx.$implicit;
    const ɵ$index_1437_r54 = ctx.$index;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate((ɵ$index_1437_r54 + 1).toString().padStart(2, "0"));
    i0.ɵɵadvance();
    i0.ɵɵclassMap("cover-art " + ctx_r1.albumArt(track_r50));
    i0.ɵɵadvance();
    i0.ɵɵconditional(track_r50.artwork_url ? 4 : 5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(track_r50.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(track_r50.album || ctx_r1.selectedArtist().name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.duration(track_r50.duration));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "A\u00F1adir " + track_r50.title + " a la cola");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "M\u00E1s opciones para " + track_r50.title)("aria-expanded", ctx_r1.openActionMenuId() === "track:" + track_r50.id);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.openActionMenuId() === "track:" + track_r50.id ? 18 : -1);
} }
function App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 256);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_For_2_Template, 19, 13, "article", 214, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.showAllArtistTracks() ? ctx_r1.artistTracks() : ctx_r1.artistTracks().slice(0, 5));
} }
function App_Conditional_4_Conditional_124_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 244)(1, "div", 253)(2, "div")(3, "p", 10);
    i0.ɵɵtext(4, "EN SU DISCOGRAF\u00CDA");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(7, App_Conditional_4_Conditional_124_Conditional_10_Conditional_7_Template, 4, 1, "button");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(8, App_Conditional_4_Conditional_124_Conditional_10_Conditional_8_Template, 3, 0, "div", 254)(9, App_Conditional_4_Conditional_124_Conditional_10_Conditional_9_Template, 2, 0, "p", 255)(10, App_Conditional_4_Conditional_124_Conditional_10_Conditional_10_Template, 3, 0, "div", 256);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1("Canciones de ", ctx_r1.selectedArtist().name);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.artistTracks().length > 5 ? 7 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.collectionTracksLoading() && !ctx_r1.artistTracks().length ? 8 : !ctx_r1.artistTracks().length ? 9 : 10);
} }
function App_Conditional_4_Conditional_124_Template(rf, ctx) { if (rf & 1) {
    const _r43 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 102);
    i0.ɵɵconditionalCreate(1, App_Conditional_4_Conditional_124_Conditional_1_Template, 18, 7, "div", 239)(2, App_Conditional_4_Conditional_124_Conditional_2_Template, 13, 1, "div", 240);
    i0.ɵɵelementStart(3, "div", 226)(4, "span");
    i0.ɵɵtext(5, "\u2315");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "input", 241);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function App_Conditional_4_Conditional_124_Template_input_ngModelChange_6_listener($event) { i0.ɵɵrestoreView(_r43); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.filterLibrary($event)); })("keydown.enter", function App_Conditional_4_Conditional_124_Template_input_keydown_enter_6_listener() { i0.ɵɵrestoreView(_r43); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.filterLibrary(ctx_r1.libraryQuery(), true)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(7, App_Conditional_4_Conditional_124_Conditional_7_Template, 3, 0, "div", 242)(8, App_Conditional_4_Conditional_124_Conditional_8_Template, 5, 0, "div", 188)(9, App_Conditional_4_Conditional_124_Conditional_9_Template, 3, 0, "div", 243);
    i0.ɵɵconditionalCreate(10, App_Conditional_4_Conditional_124_Conditional_10_Template, 11, 3, "section", 244);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.selectedArtist() ? 1 : 2);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngModel", ctx_r1.libraryQuery());
    i0.ɵɵcontrol();
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.albumsLoading() ? 7 : !ctx_r1.albums().length ? 8 : 9);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.selectedArtist() ? 10 : -1);
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("src", ctx_r1.selectedAlbum().artwork_url, i0.ɵɵsanitizeUrl)("alt", "Car\u00E1tula de " + ctx_r1.selectedAlbum().name);
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.selectedAlbum().name.charAt(0).toUpperCase());
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_18_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 147);
    i0.ɵɵelement(1, "span", 148)(2, "span", 149)(3, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 254);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_125_Conditional_1_Conditional_18_For_2_Template, 4, 0, "div", 147, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 188)(1, "h2");
    i0.ɵɵtext(2, "No encontramos canciones en este \u00E1lbum.");
    i0.ɵɵelementEnd()();
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const track_r57 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", track_r57.artwork_url, i0.ɵɵsanitizeUrl)("alt", "Car\u00E1tula de " + track_r57.album);
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u266B");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r59 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Conditional_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r59); const track_r57 = i0.ɵɵnextContext(2).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.openTrackArtist(track_r57)); });
    i0.ɵɵtext(1, "Ver artista");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r60 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Conditional_8_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r60); const track_r57 = i0.ɵɵnextContext(2).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.openTrackAlbum(track_r57)); });
    i0.ɵɵtext(1, "Ver disco");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    const _r58 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 210)(1, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r58); const track_r57 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addTrackNext(track_r57)); });
    i0.ɵɵtext(2, "A\u00F1adir a continuaci\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r58); const track_r57 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addTrackLast(track_r57)); });
    i0.ɵɵtext(4, "A\u00F1adir la \u00FAltima");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r58); const track_r57 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.replaceQueueWithTrack(track_r57)); });
    i0.ɵɵtext(6, "Sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(7, App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Conditional_7_Template, 2, 0, "button", 222);
    i0.ɵɵconditionalCreate(8, App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Conditional_8_Template, 2, 0, "button", 222);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const track_r57 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(track_r57.artist_id ? 7 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(track_r57.album_id ? 8 : -1);
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r56 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 214)(1, "span", 215);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 216);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_4_Template, 1, 2, "img", 201)(5, App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_5_Template, 2, 0, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 202)(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "span", 218);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "button", 257);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Template_button_click_13_listener() { const track_r57 = i0.ɵɵrestoreView(_r56).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.addTrack(track_r57)); });
    i0.ɵɵtext(14, "\uFF0B");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 221)(16, "button", 209);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Template_button_click_16_listener() { const track_r57 = i0.ɵɵrestoreView(_r56).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.toggleActionMenu("track:" + track_r57.id)); });
    i0.ɵɵtext(17, "\u2630");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(18, App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Conditional_18_Template, 9, 5, "div", 210);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const track_r57 = ctx.$implicit;
    const ɵ$index_1549_r61 = ctx.$index;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate((ɵ$index_1549_r61 + 1).toString().padStart(2, "0"));
    i0.ɵɵadvance();
    i0.ɵɵclassMap("cover-art " + ctx_r1.albumArt(track_r57));
    i0.ɵɵadvance();
    i0.ɵɵconditional(track_r57.artwork_url ? 4 : 5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(track_r57.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(track_r57.artist || ctx_r1.selectedAlbum().artist || "Artista desconocido");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.duration(track_r57.duration));
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "A\u00F1adir " + track_r57.title + " a la cola");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "M\u00E1s opciones para " + track_r57.title)("aria-expanded", ctx_r1.openActionMenuId() === "track:" + track_r57.id);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.openActionMenuId() === "track:" + track_r57.id ? 18 : -1);
} }
function App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 256);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_For_2_Template, 19, 13, "article", 214, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.albumTracks());
} }
function App_Conditional_4_Conditional_125_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r55 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 258);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_125_Conditional_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r55); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.backToAlbums()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "div", 259)(3, "div", 245);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_125_Conditional_1_Conditional_4_Template, 1, 2, "img", 201)(5, App_Conditional_4_Conditional_125_Conditional_1_Conditional_5_Template, 2, 1, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 246)(7, "p", 10);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "h1");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 247)(14, "button", 248);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_125_Conditional_1_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r55); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.playAlbum(ctx_r1.selectedAlbum())); });
    i0.ɵɵtext(15, "\u25B6 Reproducir y sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 260);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_125_Conditional_1_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r55); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.addAlbumTracks(ctx_r1.selectedAlbum())); });
    i0.ɵɵtext(17, "\uFF0B A\u00F1adir \u00E1lbum a la cola");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵconditionalCreate(18, App_Conditional_4_Conditional_125_Conditional_1_Conditional_18_Template, 3, 0, "div", 254)(19, App_Conditional_4_Conditional_125_Conditional_1_Conditional_19_Template, 3, 0, "div", 188)(20, App_Conditional_4_Conditional_125_Conditional_1_Conditional_20_Template, 3, 0, "div", 256);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("\u2190 Volver a ", ctx_r1.selectedArtist() ? "los \u00E1lbumes de " + ctx_r1.selectedArtist().name : "\u00E1lbumes");
    i0.ɵɵadvance(2);
    i0.ɵɵclassMap("spotlight-art " + ctx_r1.entityArt(ctx_r1.selectedAlbum()));
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.selectedAlbum().artwork_url ? 4 : 5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("\u00C1LBUM \u00B7 ", ctx_r1.selectedAlbum().year || "IBROADCAST");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.selectedAlbum().name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ctx_r1.selectedAlbum().artist || "Artista desconocido", " \u00B7 ", ctx_r1.albumTracks().length || ctx_r1.selectedAlbum().track_count || 0, " canciones");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.collectionTracksLoading() && !ctx_r1.albumTracks().length ? 18 : !ctx_r1.albumTracks().length ? 19 : 20);
} }
function App_Conditional_4_Conditional_125_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 103);
    i0.ɵɵconditionalCreate(1, App_Conditional_4_Conditional_125_Conditional_1_Template, 21, 11);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.selectedAlbum() ? 1 : -1);
} }
function App_Conditional_4_Conditional_126_Conditional_27_For_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 272);
    i0.ɵɵelement(1, "span", 273)(2, "span", 149);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_126_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵrepeaterCreate(0, App_Conditional_4_Conditional_126_Conditional_27_For_1_Template, 3, 0, "div", 272, i0.ɵɵrepeaterTrackByIdentity);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_126_Conditional_28_For_1_Template(rf, ctx) { if (rf & 1) {
    const _r63 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 275);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_126_Conditional_28_For_1_Template_button_click_0_listener() { const artist_r64 = i0.ɵɵrestoreView(_r63).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleRadioArtist(artist_r64.id)); });
    i0.ɵɵelementStart(1, "span", 276);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const artist_r64 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵclassProp("selected", ctx_r1.selectedRadioArtists().includes(artist_r64.id ?? ""));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.selectedRadioArtists().includes(artist_r64.id ?? "") ? "\u2713" : "+");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(artist_r64.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", artist_r64.track_count ?? 0, " canciones");
} }
function App_Conditional_4_Conditional_126_Conditional_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵrepeaterCreate(0, App_Conditional_4_Conditional_126_Conditional_28_For_1_Template, 7, 5, "button", 274, _forTrack1);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵrepeater(ctx_r1.artists());
} }
function App_Conditional_4_Conditional_126_Conditional_41_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 277);
    i0.ɵɵelement(1, "span", 231)(2, "span", 149)(3, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_126_Conditional_41_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 271);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_126_Conditional_41_For_2_Template, 4, 0, "div", 277, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_126_Conditional_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 188)(1, "h2");
    i0.ɵɵtext(2, "A\u00FAn no tienes radios.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4, "Selecciona artistas para crear la primera.");
    i0.ɵɵelementEnd()();
} }
function App_Conditional_4_Conditional_126_Conditional_43_For_1_Template(rf, ctx) { if (rf & 1) {
    const _r65 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 278)(1, "span", 279);
    i0.ɵɵtext(2, "\u25C9");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "button", 280);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_126_Conditional_43_For_1_Template_button_click_8_listener() { const radio_r66 = i0.ɵɵrestoreView(_r65).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playRadio(radio_r66)); });
    i0.ɵɵtext(9, "\u25B6 ");
    i0.ɵɵelementStart(10, "span");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "button", 281);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_126_Conditional_43_For_1_Template_button_click_12_listener() { const radio_r66 = i0.ɵɵrestoreView(_r65).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.editRadio(radio_r66)); });
    i0.ɵɵtext(13, "\u270E");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 282);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_126_Conditional_43_For_1_Template_button_click_14_listener() { const radio_r66 = i0.ɵɵrestoreView(_r65).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.deleteRadio(radio_r66)); });
    i0.ɵɵtext(15, "\u00D7");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const radio_r66 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(radio_r66.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", radio_r66.artist_ids.length, " ", radio_r66.artist_ids.length === 1 ? "artista" : "artistas");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "Reproducir " + radio_r66.name + " y sustituir toda la cola de Alexa");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.busy() ? "Preparando\u2026" : "Sustituir cola");
    i0.ɵɵadvance();
    i0.ɵɵariaProperty("aria-label", i0.ɵɵinterpolate1("Editar radio ", radio_r66.name));
    i0.ɵɵadvance(2);
    i0.ɵɵariaProperty("aria-label", i0.ɵɵinterpolate1("Eliminar radio ", radio_r66.name));
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function App_Conditional_4_Conditional_126_Conditional_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵrepeaterCreate(0, App_Conditional_4_Conditional_126_Conditional_43_For_1_Template, 16, 11, "article", 278, _forTrack0);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵrepeater(ctx_r1.radios());
} }
function App_Conditional_4_Conditional_126_Template(rf, ctx) { if (rf & 1) {
    const _r62 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 104)(1, "div", 261)(2, "div")(3, "p", 10);
    i0.ɵɵtext(4, "ALEXA \u00B7 TUS SELECCIONES");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6, "Radios");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8, "Crea una radio con varios artistas. Alexa mezclar\u00E1 sus canciones cuando la reproduzcas.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(9, "div", 262)(10, "section", 263)(11, "div", 264)(12, "div")(13, "span", 10);
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "h2");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "button", 64);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_126_Template_button_click_17_listener() { i0.ɵɵrestoreView(_r62); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.startNewRadio()); });
    i0.ɵɵtext(18, "Nueva");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "label", 265);
    i0.ɵɵtext(20, "Nombre de la radio");
    i0.ɵɵelementStart(21, "input", 266);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function App_Conditional_4_Conditional_126_Template_input_ngModelChange_21_listener($event) { i0.ɵɵrestoreView(_r62); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.radioName.set($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "div", 226)(23, "span");
    i0.ɵɵtext(24, "\u2315");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "input", 267);
    i0.ɵɵcontrolCreate();
    i0.ɵɵlistener("ngModelChange", function App_Conditional_4_Conditional_126_Template_input_ngModelChange_25_listener($event) { i0.ɵɵrestoreView(_r62); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.filterRadioArtists($event)); })("keydown.enter", function App_Conditional_4_Conditional_126_Template_input_keydown_enter_25_listener($event) { i0.ɵɵrestoreView(_r62); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.searchRadioArtistsOnEnter($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(26, "div", 268);
    i0.ɵɵconditionalCreate(27, App_Conditional_4_Conditional_126_Conditional_27_Template, 2, 0)(28, App_Conditional_4_Conditional_126_Conditional_28_Template, 2, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "div", 269)(30, "span");
    i0.ɵɵtext(31);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "button", 248);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_126_Template_button_click_32_listener() { i0.ɵɵrestoreView(_r62); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.saveRadio()); });
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(34, "section", 270)(35, "div", 264)(36, "div")(37, "span", 10);
    i0.ɵɵtext(38, "TU COLECCI\u00D3N");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "h2");
    i0.ɵɵtext(40, "Radios guardadas");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(41, App_Conditional_4_Conditional_126_Conditional_41_Template, 3, 0, "div", 271)(42, App_Conditional_4_Conditional_126_Conditional_42_Template, 5, 0, "div", 188)(43, App_Conditional_4_Conditional_126_Conditional_43_Template, 2, 0);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(14);
    i0.ɵɵtextInterpolate(ctx_r1.editingRadioId() ? "EDITAR RADIO" : "NUEVA RADIO");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.editingRadioId() ? "Ajusta tu selecci\u00F3n" : "Elige a qui\u00E9n escuchar");
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngModel", ctx_r1.radioName());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngModel", ctx_r1.radioSearch());
    i0.ɵɵcontrol();
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.artistsLoading() ? 27 : 28);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", ctx_r1.selectedRadioArtists().length, " artistas");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.savingRadio());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.savingRadio() ? "Guardando\u2026" : ctx_r1.editingRadioId() ? "Guardar cambios" : "Crear radio");
    i0.ɵɵadvance(8);
    i0.ɵɵconditional(ctx_r1.radiosLoading() ? 41 : !ctx_r1.radios().length ? 42 : 43);
} }
function App_Conditional_4_Conditional_127_Conditional_22_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 289);
    i0.ɵɵelement(1, "span", 165)(2, "span", 164)(3, "span", 165);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_127_Conditional_22_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 291);
    i0.ɵɵelement(1, "span", 165)(2, "span", 164)(3, "span", 149)(4, "span", 149);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_127_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 288);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_127_Conditional_22_For_2_Template, 4, 0, "article", 289, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 290);
    i0.ɵɵrepeaterCreate(4, App_Conditional_4_Conditional_127_Conditional_22_For_5_Template, 5, 0, "section", 291, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards.slice(0, 4));
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(ctx_r1.skeletonCards.slice(0, 4));
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_42_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 305)(1, "div", 306);
    i0.ɵɵelement(2, "i", 307)(3, "i", 308);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const month_r68 = ctx.$implicit;
    const stats_r69 = i0.ɵɵnextContext(2);
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("height", ctx_r1.statsShare(month_r68.finished, ctx_r1.maxTimelineCount(stats_r69)), "%");
    i0.ɵɵproperty("title", month_r68.finished + " escuchadas");
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("height", ctx_r1.statsShare(month_r68.ignored, ctx_r1.maxTimelineCount(stats_r69)), "%");
    i0.ɵɵproperty("title", month_r68.ignored + " saltadas");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.formatStatsMonth(month_r68.month));
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 300);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_127_Conditional_23_Conditional_42_For_2_Template, 6, 7, "div", 305, _forTrack2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const stats_r69 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(stats_r69.timeline);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 301);
    i0.ɵɵtext(1, "Todav\u00EDa no hay reproducciones ni canciones saltadas registradas.");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_53_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const artist_r70 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", artist_r70.artwork_url, i0.ɵɵsanitizeUrl)("alt", artist_r70.name);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_53_For_2_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const artist_r70 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵtextInterpolate1(" ", artist_r70.name.charAt(0).toUpperCase(), " ");
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_53_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 309)(1, "span", 310);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 311);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_127_Conditional_23_Conditional_53_For_2_Conditional_4_Template, 1, 2, "img", 201)(5, App_Conditional_4_Conditional_127_Conditional_23_Conditional_53_For_2_Conditional_5_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 312)(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "i");
    i0.ɵɵelement(12, "b");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const artist_r70 = ctx.$implicit;
    const ɵ$index_1907_r71 = ctx.$index;
    const stats_r69 = i0.ɵɵnextContext(2);
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate((ɵ$index_1907_r71 + 1).toString().padStart(2, "0"));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(artist_r70.artwork_url ? 4 : 5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(artist_r70.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", artist_r70.play_count, " escuchas");
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("width", ctx_r1.statsShare(artist_r70.play_count, stats_r69.top_artists[0].play_count), "%");
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 303);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_127_Conditional_23_Conditional_53_For_2_Template, 13, 6, "article", 309, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const stats_r69 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(stats_r69.top_artists);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 301);
    i0.ɵɵtext(1, "A\u00FAn no hay canciones completadas para crear este ranking.");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_64_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const album_r72 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", album_r72.artwork_url, i0.ɵɵsanitizeUrl)("alt", album_r72.name);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_64_For_2_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const album_r72 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵtextInterpolate1(" ", album_r72.name.charAt(0).toUpperCase(), " ");
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_64_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 309)(1, "span", 310);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 313);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_127_Conditional_23_Conditional_64_For_2_Conditional_4_Template, 1, 2, "img", 201)(5, App_Conditional_4_Conditional_127_Conditional_23_Conditional_64_For_2_Conditional_5_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 312)(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "i");
    i0.ɵɵelement(12, "b");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const album_r72 = ctx.$implicit;
    const ɵ$index_1954_r73 = ctx.$index;
    const stats_r69 = i0.ɵɵnextContext(2);
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate((ɵ$index_1954_r73 + 1).toString().padStart(2, "0"));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(album_r72.artwork_url ? 4 : 5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(album_r72.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", album_r72.artist, " \u00B7 ", album_r72.play_count, " escuchas");
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("width", ctx_r1.statsShare(album_r72.play_count, stats_r69.top_albums[0].play_count), "%");
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_64_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 303);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_127_Conditional_23_Conditional_64_For_2_Template, 13, 7, "article", 309, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const stats_r69 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(stats_r69.top_albums);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_65_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 301);
    i0.ɵɵtext(1, "A\u00FAn no hay \u00E1lbumes escuchados por completo.");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_75_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const track_r74 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", track_r74.artwork_url, i0.ɵɵsanitizeUrl)("alt", track_r74.album || track_r74.title);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_75_For_2_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, " \u266B ");
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_75_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 309)(1, "span", 310);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 313);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_127_Conditional_23_Conditional_75_For_2_Conditional_4_Template, 1, 2, "img", 201)(5, App_Conditional_4_Conditional_127_Conditional_23_Conditional_75_For_2_Conditional_5_Template, 1, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 312)(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const track_r74 = ctx.$implicit;
    const ɵ$index_2001_r75 = ctx.$index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate((ɵ$index_2001_r75 + 1).toString().padStart(2, "0"));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(track_r74.artwork_url ? 4 : 5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(track_r74.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", track_r74.artist || track_r74.album, " \u00B7 ", track_r74.play_count, " escuchas");
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_75_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 303);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_127_Conditional_23_Conditional_75_For_2_Template, 11, 5, "article", 309, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const stats_r69 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(stats_r69.top_tracks);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_76_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 301);
    i0.ɵɵtext(1, "A\u00FAn no hay canciones completadas.");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_86_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const track_r76 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", track_r76.artwork_url, i0.ɵɵsanitizeUrl)("alt", track_r76.album || track_r76.title);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_86_For_2_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, " \u266B ");
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_86_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 309)(1, "span", 310);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 313);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_127_Conditional_23_Conditional_86_For_2_Conditional_4_Template, 1, 2, "img", 201)(5, App_Conditional_4_Conditional_127_Conditional_23_Conditional_86_For_2_Conditional_5_Template, 1, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 312)(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const track_r76 = ctx.$implicit;
    const ɵ$index_2044_r77 = ctx.$index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate((ɵ$index_2044_r77 + 1).toString().padStart(2, "0"));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(track_r76.artwork_url ? 4 : 5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(track_r76.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate3("", track_r76.artist || track_r76.album, " \u00B7 ", track_r76.ignore_count, " ", track_r76.ignore_count === 1 ? "salto" : "saltos");
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_86_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 303);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_127_Conditional_23_Conditional_86_For_2_Template, 11, 6, "article", 309, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const stats_r69 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(stats_r69.ignored_tracks);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_87_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 301);
    i0.ɵɵtext(1, "No hay canciones saltadas registradas.");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_97_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const event_r78 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", event_r78.artwork_url, i0.ɵɵsanitizeUrl)("alt", event_r78.album || event_r78.title);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_97_For_2_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, " \u266B ");
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_97_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 309)(1, "span", 314);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 313);
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_127_Conditional_23_Conditional_97_For_2_Conditional_4_Template, 1, 2, "img", 201)(5, App_Conditional_4_Conditional_127_Conditional_23_Conditional_97_For_2_Conditional_5_Template, 1, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 312)(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const event_r78 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("recent-ignored", event_r78.outcome === "skipped");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(event_r78.outcome === "finished" ? "\u2713" : "\u21B7");
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(event_r78.artwork_url ? 4 : 5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(event_r78.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate3("", event_r78.artist || event_r78.album, " \u00B7 ", event_r78.outcome === "finished" ? "Escuchada" : "Saltada", " \u00B7 ", ctx_r1.formatStatsDate(event_r78.event_at));
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_97_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 303);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_127_Conditional_23_Conditional_97_For_2_Template, 11, 8, "article", 309, _forTrack3);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const stats_r69 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(stats_r69.recent);
} }
function App_Conditional_4_Conditional_127_Conditional_23_Conditional_98_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 301);
    i0.ɵɵtext(1, "Tu actividad de Alexa aparecer\u00E1 aqu\u00ED.");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_127_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 292)(1, "article", 289)(2, "span");
    i0.ɵɵtext(3, "ESCUCHADAS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7, "reproducciones completadas");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "article", 293)(9, "span");
    i0.ɵɵtext(10, "IGNORADAS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "strong");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "small");
    i0.ɵɵtext(14, "canciones saltadas en Alexa");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "article", 289)(16, "span");
    i0.ɵɵtext(17, "CANCIONES DISTINTAS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "strong");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "small");
    i0.ɵɵtext(21, "con actividad registrada");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "article", 294)(23, "span");
    i0.ɵɵtext(24, "TIEMPO ESCUCHADO");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "strong");
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "small");
    i0.ɵɵtext(28, "incluye el tiempo antes de saltar");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(29, "div", 295)(30, "section", 296)(31, "div", 297)(32, "div")(33, "p", 10);
    i0.ɵɵtext(34, "\u00DALTIMOS 12 MESES");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "h2");
    i0.ɵɵtext(36, "Tu actividad en Alexa");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(37, "span");
    i0.ɵɵelement(38, "i", 298);
    i0.ɵɵtext(39, " Escuchadas ");
    i0.ɵɵelement(40, "i", 299);
    i0.ɵɵtext(41, " Saltadas");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(42, App_Conditional_4_Conditional_127_Conditional_23_Conditional_42_Template, 3, 0, "div", 300)(43, App_Conditional_4_Conditional_127_Conditional_23_Conditional_43_Template, 2, 0, "p", 301);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "section", 302)(45, "div", 297)(46, "div")(47, "p", 10);
    i0.ɵɵtext(48, "TUS FAVORITOS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "h2");
    i0.ɵɵtext(50, "Artistas de \u00E1lbumes");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(51, "span");
    i0.ɵɵtext(52, "por escuchas completadas");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(53, App_Conditional_4_Conditional_127_Conditional_23_Conditional_53_Template, 3, 0, "div", 303)(54, App_Conditional_4_Conditional_127_Conditional_23_Conditional_54_Template, 2, 0, "p", 301);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "section", 302)(56, "div", 297)(57, "div")(58, "p", 10);
    i0.ɵɵtext(59, "DISCOS M\u00C1S ESCUCHADOS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(60, "h2");
    i0.ɵɵtext(61, "\u00C1lbumes favoritos");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(62, "span");
    i0.ɵɵtext(63, "por escuchas completadas");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(64, App_Conditional_4_Conditional_127_Conditional_23_Conditional_64_Template, 3, 0, "div", 303)(65, App_Conditional_4_Conditional_127_Conditional_23_Conditional_65_Template, 2, 0, "p", 301);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(66, "section", 302)(67, "div", 297)(68, "div")(69, "p", 10);
    i0.ɵɵtext(70, "EN BUCLE");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(71, "h2");
    i0.ɵɵtext(72, "Canciones m\u00E1s escuchadas");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(73, "span");
    i0.ɵɵtext(74, "reproducciones completadas");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(75, App_Conditional_4_Conditional_127_Conditional_23_Conditional_75_Template, 3, 0, "div", 303)(76, App_Conditional_4_Conditional_127_Conditional_23_Conditional_76_Template, 2, 0, "p", 301);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(77, "section", 302)(78, "div", 297)(79, "div")(80, "p", 10);
    i0.ɵɵtext(81, "LAS QUE HAS PASADO");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(82, "h2");
    i0.ɵɵtext(83, "Canciones ignoradas");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(84, "span");
    i0.ɵɵtext(85, "saltos en Alexa");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(86, App_Conditional_4_Conditional_127_Conditional_23_Conditional_86_Template, 3, 0, "div", 303)(87, App_Conditional_4_Conditional_127_Conditional_23_Conditional_87_Template, 2, 0, "p", 301);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(88, "section", 304)(89, "div", 297)(90, "div")(91, "p", 10);
    i0.ɵɵtext(92, "LO \u00DALTIMO");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(93, "h2");
    i0.ɵɵtext(94, "Actividad reciente");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(95, "span");
    i0.ɵɵtext(96);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(97, App_Conditional_4_Conditional_127_Conditional_23_Conditional_97_Template, 3, 0, "div", 303)(98, App_Conditional_4_Conditional_127_Conditional_23_Conditional_98_Template, 2, 0, "p", 301);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const stats_r69 = ctx;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(stats_r69.totals.finished.toLocaleString("es-ES"));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(stats_r69.totals.ignored.toLocaleString("es-ES"));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(stats_r69.totals.unique_tracks.toLocaleString("es-ES"));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r1.formatListeningTime(stats_r69.totals.listening_seconds));
    i0.ɵɵadvance(16);
    i0.ɵɵconditional(stats_r69.totals.finished || stats_r69.totals.ignored ? 42 : 43);
    i0.ɵɵadvance(11);
    i0.ɵɵconditional(stats_r69.top_artists.length ? 53 : 54);
    i0.ɵɵadvance(11);
    i0.ɵɵconditional(stats_r69.top_albums.length ? 64 : 65);
    i0.ɵɵadvance(11);
    i0.ɵɵconditional(stats_r69.top_tracks.length ? 75 : 76);
    i0.ɵɵadvance(11);
    i0.ɵɵconditional(stats_r69.ignored_tracks.length ? 86 : 87);
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate1("", stats_r69.recent.length, " eventos");
    i0.ɵɵadvance();
    i0.ɵɵconditional(stats_r69.recent.length ? 97 : 98);
} }
function App_Conditional_4_Conditional_127_Conditional_24_Template(rf, ctx) { if (rf & 1) {
    const _r79 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 287)(1, "p");
    i0.ɵɵtext(2, "No se han podido cargar las estad\u00EDsticas.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 249);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_127_Conditional_24_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r79); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.openStatistics()); });
    i0.ɵɵtext(4, "Reintentar");
    i0.ɵɵelementEnd()();
} }
function App_Conditional_4_Conditional_127_Template(rf, ctx) { if (rf & 1) {
    const _r67 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 105)(1, "div", 283)(2, "div")(3, "p", 10);
    i0.ɵɵtext(4, "ALEXA \u00B7 TU ACTIVIDAD");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6, "Lo que has");
    i0.ɵɵelement(7, "br");
    i0.ɵɵelementStart(8, "em");
    i0.ɵɵtext(9, "escuchado.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "p");
    i0.ɵɵtext(11, "Reproducciones completadas, canciones que has saltado y los artistas de \u00E1lbumes que m\u00E1s has escuchado.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "div", 284)(13, "div", 285)(14, "span");
    i0.ɵɵtext(15, "RD");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "i");
    i0.ɵɵtext(17, "\u266B");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "b");
    i0.ɵɵtext(19, "\u266A");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "button", 286);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_127_Template_button_click_20_listener() { i0.ɵɵrestoreView(_r67); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openStatistics()); });
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(22, App_Conditional_4_Conditional_127_Conditional_22_Template, 6, 0)(23, App_Conditional_4_Conditional_127_Conditional_23_Template, 99, 11)(24, App_Conditional_4_Conditional_127_Conditional_24_Template, 5, 0, "div", 287);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_5_0;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(20);
    i0.ɵɵproperty("disabled", ctx_r1.statisticsLoading());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.statisticsLoading() ? "\u2026" : "\u21BB");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.statisticsLoading() && !ctx_r1.statistics() ? 22 : (tmp_5_0 = ctx_r1.statistics()) ? 23 : !ctx_r1.statisticsLoading() ? 24 : -1, tmp_5_0);
} }
function App_Conditional_4_Conditional_128_Conditional_18_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 322);
    i0.ɵɵelement(1, "span", 148)(2, "span", 149)(3, "span", 150);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_128_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 319);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_128_Conditional_18_For_2_Template, 4, 0, "div", 322, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_128_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    const _r81 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 320)(1, "div", 323)(2, "div")(3, "span", 7);
    i0.ɵɵelement(4, "span")(5, "span")(6, "span");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(7, "p", 10);
    i0.ɵɵtext(8, "UNA P\u00C1GINA EN BLANCO");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "h2");
    i0.ɵɵtext(10, "\u00BFQu\u00E9 te apetece escuchar?");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12, "Busca en tu biblioteca y a\u00F1ade canciones.");
    i0.ɵɵelement(13, "br");
    i0.ɵɵtext(14, "Alexa las tendr\u00E1 preparadas cuando abras la skill.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "button", 324);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Conditional_19_Template_button_click_15_listener() { i0.ɵɵrestoreView(_r81); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.openSearch()); });
    i0.ɵɵtext(16, "Explorar mi m\u00FAsica ");
    i0.ɵɵelementStart(17, "span");
    i0.ɵɵtext(18, "\u2192");
    i0.ɵɵelementEnd()()();
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_0_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const track_r83 = i0.ɵɵnextContext();
    i0.ɵɵproperty("src", track_r83.artwork_url, i0.ɵɵsanitizeUrl)("alt", "Car\u00E1tula de " + track_r83.album);
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_0_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u266B");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_0_Conditional_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "b");
    i0.ɵɵtext(1, "\u00B7");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(2);
} if (rf & 2) {
    const track_r83 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", track_r83.album, " ");
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r82 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 325)(1, "div", 331);
    i0.ɵɵconditionalCreate(2, App_Conditional_4_Conditional_128_Conditional_20_Conditional_0_Conditional_2_Template, 1, 2, "img", 201)(3, App_Conditional_4_Conditional_128_Conditional_20_Conditional_0_Conditional_3_Template, 2, 0, "span");
    i0.ɵɵelementStart(4, "div", 332);
    i0.ɵɵelement(5, "i")(6, "i")(7, "i")(8, "i");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 333)(10, "span", 10);
    i0.ɵɵelement(11, "i", 334);
    i0.ɵɵtext(12, " SONANDO AHORA");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "strong");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "span");
    i0.ɵɵtext(16);
    i0.ɵɵconditionalCreate(17, App_Conditional_4_Conditional_128_Conditional_20_Conditional_0_Conditional_17_Template, 3, 1);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "button", 143);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Conditional_20_Conditional_0_Template_button_click_18_listener() { const track_r83 = i0.ɵɵrestoreView(_r82); const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playInBrowser(track_r83)); });
    i0.ɵɵtext(19, "\u25B6 Escuchar aqu\u00ED");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "span", 335);
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const track_r83 = ctx;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("playing-cover " + ctx_r1.albumArt(track_r83));
    i0.ɵɵadvance();
    i0.ɵɵconditional(track_r83.artwork_url ? 2 : 3);
    i0.ɵɵadvance(12);
    i0.ɵɵtextInterpolate(track_r83.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(track_r83.artist || "Artista desconocido");
    i0.ɵɵadvance();
    i0.ɵɵconditional(track_r83.album ? 17 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.browserLoading());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.duration(track_r83.duration));
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r84 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 336);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Conditional_20_Conditional_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r84); const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.clearPending()); });
    i0.ɵɵtext(1, "Vaciar cola");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r85 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 328)(1, "span");
    i0.ɵɵtext(2, "\u2726");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "strong");
    i0.ɵɵtext(5, "No hay canciones pendientes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p");
    i0.ɵɵtext(7, "A\u00F1ade m\u00FAsica para que suene despu\u00E9s.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Conditional_20_Conditional_8_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r85); const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openSearch()); });
    i0.ɵɵtext(9, "A\u00F1adir canciones ");
    i0.ɵɵelementStart(10, "span");
    i0.ɵɵtext(11, "\u2192");
    i0.ɵɵelementEnd()()();
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const item_r87 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", item_r87.artwork_url, i0.ɵɵsanitizeUrl)("alt", "Car\u00E1tula de " + item_r87.album);
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u266B");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r86 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 338);
    i0.ɵɵlistener("dragstart", function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Template_article_dragstart_0_listener($event) { const item_r87 = i0.ɵɵrestoreView(_r86).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.startDrag($event, item_r87)); })("dragover", function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Template_article_dragover_0_listener($event) { i0.ɵɵrestoreView(_r86); const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.allowDrop($event)); })("drop", function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Template_article_drop_0_listener($event) { const item_r87 = i0.ɵɵrestoreView(_r86).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.dropOn($event, item_r87)); });
    i0.ɵɵelementStart(1, "span", 339);
    i0.ɵɵtext(2, "\u283F");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span", 340);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 341);
    i0.ɵɵconditionalCreate(6, App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Conditional_6_Template, 1, 2, "img", 201)(7, App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Conditional_7_Template, 2, 0, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 202)(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "span");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "span", 217);
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "span", 218);
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div", 342)(18, "button", 343);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Template_button_click_18_listener() { const item_r87 = i0.ɵɵrestoreView(_r86).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.playInBrowser(item_r87)); });
    i0.ɵɵtext(19, "\u25B6");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "button", 344);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Template_button_click_20_listener() { const item_r87 = i0.ɵɵrestoreView(_r86).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.move(item_r87, -1)); });
    i0.ɵɵtext(21, "\u2191");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "button", 345);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Template_button_click_22_listener() { const item_r87 = i0.ɵɵrestoreView(_r86).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.move(item_r87, 1)); });
    i0.ɵɵtext(23, "\u2193");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "button", 346);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Template_button_click_24_listener() { const item_r87 = i0.ɵɵrestoreView(_r86).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.remove(item_r87)); });
    i0.ɵɵtext(25, "\u00D7");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const item_r87 = ctx.$implicit;
    const ɵ$index_2280_r88 = ctx.$index;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate((ɵ$index_2280_r88 + 1).toString().padStart(2, "0"));
    i0.ɵɵadvance();
    i0.ɵɵclassMap("cover-art small-cover " + ctx_r1.albumArt(item_r87));
    i0.ɵɵadvance();
    i0.ɵɵconditional(item_r87.artwork_url ? 6 : 7);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(item_r87.title);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r87.artist || "Artista desconocido");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r87.album || "\u2014");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.duration(item_r87.duration));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.browserLoading());
    i0.ɵɵattribute("aria-label", "Escuchar aqu\u00ED: " + item_r87.title);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ɵ$index_2280_r88 === 0 || ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ɵ$index_2280_r88 === ctx_r1.editableQueue().length - 1 || ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "Quitar " + item_r87.title);
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 329);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_For_2_Template, 26, 14, "article", 337, _forTrack4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.editableQueue());
} }
function App_Conditional_4_Conditional_128_Conditional_20_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 330)(1, "span");
    i0.ɵɵtext(2, "\u2727");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3, " Arrastra para reordenar ");
    i0.ɵɵelement(4, "i");
    i0.ɵɵtext(5, " Las canciones enviadas a Alexa quedan protegidas");
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_128_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, App_Conditional_4_Conditional_128_Conditional_20_Conditional_0_Template, 22, 8, "article", 325);
    i0.ɵɵelementStart(1, "div", 326)(2, "div")(3, "span", 10);
    i0.ɵɵtext(4, "LA COLA");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h2");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(7, App_Conditional_4_Conditional_128_Conditional_20_Conditional_7_Template, 2, 1, "button", 327);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(8, App_Conditional_4_Conditional_128_Conditional_20_Conditional_8_Template, 12, 0, "div", 328)(9, App_Conditional_4_Conditional_128_Conditional_20_Conditional_9_Template, 3, 0, "div", 329);
    i0.ɵɵconditionalCreate(10, App_Conditional_4_Conditional_128_Conditional_20_Conditional_10_Template, 6, 0, "div", 330);
} if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵconditional((tmp_4_0 = ctx_r1.nowPlaying()) ? 0 : -1, tmp_4_0);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate2("", ctx_r1.pendingCount(), " ", ctx_r1.pendingCount() === 1 ? "canci\u00F3n" : "canciones", " a continuaci\u00F3n");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.pendingCount() > 0 ? 7 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.editableQueue().length ? 8 : 9);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.editableQueue().length ? 10 : -1);
} }
function App_Conditional_4_Conditional_128_Template(rf, ctx) { if (rf & 1) {
    const _r80 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 106)(1, "div", 315)(2, "div")(3, "p", 10);
    i0.ɵɵtext(4, "TU M\u00DASICA \u00B7 EN DIRECTO");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6, "La cola ");
    i0.ɵɵelementStart(7, "em");
    i0.ɵɵtext(8, "suena as\u00ED.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10, "Organiza lo que Alexa reproducir\u00E1 a continuaci\u00F3n.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 316)(12, "button", 317);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r80); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openSearch()); });
    i0.ɵɵelementStart(13, "span");
    i0.ɵɵtext(14, "\uFF0B");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(15, " A\u00F1adir m\u00FAsica");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 318);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r80); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.clearPending()); });
    i0.ɵɵtext(17, "\u00B7\u00B7\u00B7");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(18, App_Conditional_4_Conditional_128_Conditional_18_Template, 3, 0, "div", 319)(19, App_Conditional_4_Conditional_128_Conditional_19_Template, 19, 0, "div", 320)(20, App_Conditional_4_Conditional_128_Conditional_20_Template, 11, 6);
    i0.ɵɵelementStart(21, "div", 321)(22, "span");
    i0.ɵɵtext(23, "RITMO DIGITAL ");
    i0.ɵɵelementStart(24, "i");
    i0.ɵɵtext(25, "\u2022");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(26, " TU M\u00DASICA, EN ORDEN");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_128_Template_button_click_27_listener() { i0.ɵɵrestoreView(_r80); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.loadDashboard()); });
    i0.ɵɵtext(28, "\u00DAltima sincronizaci\u00F3n ");
    i0.ɵɵelementStart(29, "span");
    i0.ɵɵtext(30, "\u21BB");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(16);
    i0.ɵɵproperty("disabled", ctx_r1.pendingCount() === 0 || ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.loadingQueue() && !ctx_r1.queue().length ? 18 : !ctx_r1.queue().length ? 19 : 20);
} }
function App_Conditional_4_Conditional_129_Conditional_65_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 163);
    i0.ɵɵelement(1, "span", 148)(2, "span", 164)(3, "span", 165);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_129_Conditional_65_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 359);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_129_Conditional_65_For_2_Template, 4, 0, "article", 163, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r92 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 210)(1, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_4_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r92); const album_r91 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.addAlbumNext(album_r91)); });
    i0.ɵɵtext(2, "A\u00F1adir a continuaci\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_4_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r92); const album_r91 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.addAlbumLast(album_r91)); });
    i0.ɵɵtext(4, "A\u00F1adir la \u00FAltima");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_4_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r92); const album_r91 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playAlbum(album_r91)); });
    i0.ɵɵtext(6, "Sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_4_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r92); const album_r91 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbum(album_r91)); });
    i0.ɵɵtext(8, "Ver disco");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_4_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r92); const album_r91 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleEntityRandom("album", album_r91, "exclude_random")); });
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_4_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r92); const album_r91 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleEntityRandom("album", album_r91, "exclude_group_random")); });
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const album_r91 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.isExcluded("album", album_r91.id, "exclude_random") ? "Incluir en aleatorio" : "Excluir de aleatorio");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.isExcluded("album", album_r91.id, "exclude_group_random") ? "Incluir en grupo aleatorio" : "Excluir de grupo aleatorio");
} }
function App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const album_r91 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", album_r91.artwork_url, i0.ɵɵsanitizeUrl)("alt", "Car\u00E1tula de " + album_r91.name);
} }
function App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const album_r91 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(album_r91.name.charAt(0).toUpperCase());
} }
function App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const album_r91 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵtextInterpolate1(" \u00B7 ", album_r91.year, " ");
} }
function App_Conditional_4_Conditional_129_Conditional_66_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r90 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 364)(1, "div", 233)(2, "button", 209);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_66_For_2_Template_button_click_2_listener() { const album_r91 = i0.ɵɵrestoreView(_r90).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleActionMenu(ctx_r1.entityMenuKey("album", album_r91.id))); });
    i0.ɵɵtext(3, "\u2630");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_4_Template, 13, 5, "div", 210);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 365);
    i0.ɵɵconditionalCreate(6, App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_6_Template, 1, 2, "img", 201)(7, App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_7_Template, 2, 1, "span");
    i0.ɵɵelementStart(8, "button", 366);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_66_For_2_Template_button_click_8_listener() { const album_r91 = i0.ɵɵrestoreView(_r90).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playAlbum(album_r91)); });
    i0.ɵɵtext(9, "\u25B6");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "strong");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "span");
    i0.ɵɵtext(13);
    i0.ɵɵconditionalCreate(14, App_Conditional_4_Conditional_129_Conditional_66_For_2_Conditional_14_Template, 1, 1);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const album_r91 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "M\u00E1s opciones para " + album_r91.name)("aria-expanded", ctx_r1.openActionMenuId() === ctx_r1.entityMenuKey("album", album_r91.id));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.openActionMenuId() === ctx_r1.entityMenuKey("album", album_r91.id) ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("album-cover " + ctx_r1.entityArt(album_r91));
    i0.ɵɵadvance();
    i0.ɵɵconditional(album_r91.artwork_url ? 6 : 7);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "Reproducir " + album_r91.name + " y sustituir la cola de Alexa");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(album_r91.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(album_r91.artist || "Artista desconocido");
    i0.ɵɵadvance();
    i0.ɵɵconditional(album_r91.year ? 14 : -1);
} }
function App_Conditional_4_Conditional_129_Conditional_66_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 360);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_129_Conditional_66_For_2_Template, 15, 12, "article", 364, _forTrack1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.albums().slice(0, 6));
} }
function App_Conditional_4_Conditional_129_Conditional_77_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 230);
    i0.ɵɵelement(1, "span", 231)(2, "span", 164)(3, "span", 165);
    i0.ɵɵelementEnd();
} }
function App_Conditional_4_Conditional_129_Conditional_77_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 362);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_129_Conditional_77_For_2_Template, 4, 0, "article", 230, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.skeletonCards);
} }
function App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r95 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 210)(1, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_4_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r95); const artist_r94 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.addArtistNext(artist_r94)); });
    i0.ɵɵtext(2, "A\u00F1adir a continuaci\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_4_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r95); const artist_r94 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.addArtistLast(artist_r94)); });
    i0.ɵɵtext(4, "A\u00F1adir la \u00FAltima");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 212);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_4_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r95); const artist_r94 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playArtist(artist_r94)); });
    i0.ɵɵtext(6, "Sustituir cola");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_4_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r95); const artist_r94 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbums(artist_r94)); });
    i0.ɵɵtext(8, "Ver artista");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_4_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r95); const artist_r94 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleEntityRandom("artist", artist_r94, "exclude_random")); });
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 211);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_4_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r95); const artist_r94 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleEntityRandom("artist", artist_r94, "exclude_group_random")); });
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const artist_r94 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.isExcluded("artist", artist_r94.id, "exclude_random") ? "Incluir en aleatorio" : "Excluir de aleatorio");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.isExcluded("artist", artist_r94.id, "exclude_group_random") ? "Incluir en grupo aleatorio" : "Excluir de grupo aleatorio");
} }
function App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 201);
} if (rf & 2) {
    const artist_r94 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("src", artist_r94.artwork_url, i0.ɵɵsanitizeUrl)("alt", artist_r94.name);
} }
function App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const artist_r94 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵtextInterpolate1(" ", artist_r94.name.charAt(0).toUpperCase(), " ");
} }
function App_Conditional_4_Conditional_129_Conditional_78_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r93 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 367)(1, "div", 233)(2, "button", 209);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_78_For_2_Template_button_click_2_listener() { const artist_r94 = i0.ɵɵrestoreView(_r93).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.toggleActionMenu(ctx_r1.entityMenuKey("artist", artist_r94.id))); });
    i0.ɵɵtext(3, "\u2630");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_4_Template, 13, 5, "div", 210);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 234);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_78_For_2_Template_button_click_5_listener() { const artist_r94 = i0.ɵɵrestoreView(_r93).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbums(artist_r94)); });
    i0.ɵɵconditionalCreate(6, App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_6_Template, 1, 2, "img", 201)(7, App_Conditional_4_Conditional_129_Conditional_78_For_2_Conditional_7_Template, 1, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 235);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_78_For_2_Template_button_click_8_listener() { const artist_r94 = i0.ɵɵrestoreView(_r93).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.openAlbums(artist_r94)); });
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "span", 236);
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 366);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Conditional_78_For_2_Template_button_click_12_listener() { const artist_r94 = i0.ɵɵrestoreView(_r93).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.playArtist(artist_r94)); });
    i0.ɵɵtext(13, "\u25B6");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const artist_r94 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "M\u00E1s opciones para " + artist_r94.name)("aria-expanded", ctx_r1.openActionMenuId() === ctx_r1.entityMenuKey("artist", artist_r94.id));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.openActionMenuId() === ctx_r1.entityMenuKey("artist", artist_r94.id) ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵclassMap("artist-avatar " + ctx_r1.entityArt(artist_r94));
    i0.ɵɵadvance();
    i0.ɵɵconditional(artist_r94.artwork_url ? 6 : 7);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(artist_r94.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", artist_r94.track_count ?? 0, " canciones");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵattribute("aria-label", "Reproducir " + artist_r94.name + " y sustituir la cola de Alexa");
} }
function App_Conditional_4_Conditional_129_Conditional_78_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 363);
    i0.ɵɵrepeaterCreate(1, App_Conditional_4_Conditional_129_Conditional_78_For_2_Template, 14, 11, "article", 367, _forTrack1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.artists().slice(0, 5));
} }
function App_Conditional_4_Conditional_129_Template(rf, ctx) { if (rf & 1) {
    const _r89 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 107)(1, "div", 347)(2, "div", 348)(3, "p", 10);
    i0.ɵɵtext(4, "TU M\u00DASICA, EN UN SOLO LUGAR");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6, "Lo que quieres");
    i0.ɵɵelement(7, "br");
    i0.ɵɵtext(8, "escuchar, ");
    i0.ɵɵelementStart(9, "em");
    i0.ɵɵtext(10, "ahora.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12, "Explora tu biblioteca de iBroadcast y pon \u00E1lbumes y artistas en la cola de Alexa.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "button", 349);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Template_button_click_13_listener() { i0.ɵɵrestoreView(_r89); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openSearch()); });
    i0.ɵɵelementStart(14, "span");
    i0.ɵɵtext(15, "\u2315");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(16, " Encuentra m\u00FAsica");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "div", 350)(18, "div", 351)(19, "span");
    i0.ɵɵtext(20, "RD");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(21, "div", 352);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "div", 353)(23, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Template_button_click_23_listener() { i0.ɵɵrestoreView(_r89); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openAlbums()); });
    i0.ɵɵelementStart(24, "span", 354);
    i0.ɵɵtext(25, "\u25A6");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "span");
    i0.ɵɵtext(27, "Ver \u00E1lbumes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "b");
    i0.ɵɵtext(29, "\u2192");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(30, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Template_button_click_30_listener() { i0.ɵɵrestoreView(_r89); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openArtists()); });
    i0.ɵɵelementStart(31, "span", 355);
    i0.ɵɵtext(32, "\u266C");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "span");
    i0.ɵɵtext(34, "Explorar artistas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "b");
    i0.ɵɵtext(36, "\u2192");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(37, "button", 356);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Template_button_click_37_listener() { i0.ɵɵrestoreView(_r89); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.playRandomGroup()); });
    i0.ɵɵelementStart(38, "span", 357);
    i0.ɵɵtext(39, "\u2928");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "span");
    i0.ɵɵtext(41, "Grupo aleatorio ");
    i0.ɵɵelementStart(42, "small");
    i0.ɵɵtext(43, "Artista con m\u00E1s de 10 canciones");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(44, "b");
    i0.ɵɵtext(45, "\u25B6");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(46, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Template_button_click_46_listener() { i0.ɵɵrestoreView(_r89); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openQueue()); });
    i0.ɵɵelementStart(47, "span", 358);
    i0.ɵɵtext(48, "\u224B");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "span");
    i0.ɵɵtext(50, "Cola de Alexa ");
    i0.ɵɵelementStart(51, "small");
    i0.ɵɵtext(52);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(53, "b");
    i0.ɵɵtext(54, "\u2192");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(55, "div", 253)(56, "div")(57, "p", 10);
    i0.ɵɵtext(58, "IBROADCAST");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(59, "h2");
    i0.ɵɵtext(60, "\u00C1lbumes para descubrir");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(61, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Template_button_click_61_listener() { i0.ɵɵrestoreView(_r89); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openAlbums()); });
    i0.ɵɵtext(62, "Mostrar todos ");
    i0.ɵɵelementStart(63, "span");
    i0.ɵɵtext(64, "\u2192");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(65, App_Conditional_4_Conditional_129_Conditional_65_Template, 3, 0, "div", 359)(66, App_Conditional_4_Conditional_129_Conditional_66_Template, 3, 0, "div", 360);
    i0.ɵɵelementStart(67, "div", 361)(68, "div")(69, "p", 10);
    i0.ɵɵtext(70, "NOMBRES QUE TE GUSTAN");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(71, "h2");
    i0.ɵɵtext(72, "Artistas");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(73, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Conditional_129_Template_button_click_73_listener() { i0.ɵɵrestoreView(_r89); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openArtists()); });
    i0.ɵɵtext(74, "Mostrar todos ");
    i0.ɵɵelementStart(75, "span");
    i0.ɵɵtext(76, "\u2192");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(77, App_Conditional_4_Conditional_129_Conditional_77_Template, 3, 0, "div", 362)(78, App_Conditional_4_Conditional_129_Conditional_78_Template, 3, 0, "div", 363);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(37);
    i0.ɵɵproperty("disabled", ctx_r1.busy());
    i0.ɵɵadvance(15);
    i0.ɵɵtextInterpolate1("", ctx_r1.pendingCount(), " pendientes");
    i0.ɵɵadvance(13);
    i0.ɵɵconditional(ctx_r1.albumsLoading() ? 65 : 66);
    i0.ɵɵadvance(12);
    i0.ɵɵconditional(ctx_r1.artistsLoading() ? 77 : 78);
} }
function App_Conditional_4_Conditional_135_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "img", 112);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("src", ctx_r1.browserTrack().artwork_url, i0.ɵɵsanitizeUrl);
} }
function App_Conditional_4_Conditional_136_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, " \u266B ");
} }
function App_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 6)(1, "aside", 66)(2, "a", 67);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_a_click_2_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openQueue()); });
    i0.ɵɵelementStart(3, "span", 7);
    i0.ɵɵelement(4, "span")(5, "span")(6, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "span");
    i0.ɵɵtext(8, "RITMO");
    i0.ɵɵelement(9, "br");
    i0.ɵɵtext(10, "DIGITAL");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 68);
    i0.ɵɵtext(12, "TU BIBLIOTECA");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "nav", 69)(14, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openHome()); });
    i0.ɵɵelementStart(15, "span", 71);
    i0.ɵɵtext(16, "\u2302");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "span");
    i0.ɵɵtext(18, "Inicio");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_19_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openSearch()); });
    i0.ɵɵelementStart(20, "span", 72);
    i0.ɵɵtext(21, "\u2315");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "span");
    i0.ɵɵtext(23, "Buscar");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(24, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_24_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openArtists()); });
    i0.ɵɵelementStart(25, "span", 71);
    i0.ɵɵtext(26, "\u266C");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "span");
    i0.ɵɵtext(28, "Artistas");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(29, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_29_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openAlbums()); });
    i0.ɵɵelementStart(30, "span", 71);
    i0.ɵɵtext(31, "\u25A6");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "span");
    i0.ɵɵtext(33, "\u00C1lbumes");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_34_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openPodcasts()); });
    i0.ɵɵelementStart(35, "span", 71);
    i0.ɵɵtext(36, "\u25C9");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "span");
    i0.ɵɵtext(38, "Podcasts");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(39, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_39_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openPodcastLatest()); });
    i0.ɵɵelementStart(40, "span", 71);
    i0.ɵɵtext(41, "\u2726");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "span");
    i0.ɵɵtext(43, "\u00DAltimos episodios");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(44, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_44_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openRadios()); });
    i0.ɵɵelementStart(45, "span", 71);
    i0.ɵɵtext(46, "\u25C9");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "span");
    i0.ɵɵtext(48, "Radios");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(49, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_49_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openStatistics()); });
    i0.ɵɵelementStart(50, "span", 71);
    i0.ɵɵtext(51, "\u25A5");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "span");
    i0.ɵɵtext(53, "Estad\u00EDsticas");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(54, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_54_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openLogs()); });
    i0.ɵɵelementStart(55, "span", 71);
    i0.ɵɵtext(56, "\u2637");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(57, "span");
    i0.ɵɵtext(58, "Logs de Alexa");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(59, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_59_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openQueue()); });
    i0.ɵɵelementStart(60, "span", 73);
    i0.ɵɵtext(61, "\u224B");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(62, "span");
    i0.ɵɵtext(63, "Cola de Alexa");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(64, "span", 74);
    i0.ɵɵtext(65);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(66, "div", 75)(67, "div", 76);
    i0.ɵɵelement(68, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(69, "div")(70, "span", 77);
    i0.ɵɵtext(71, "Alexa conectada");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(72, "span", 78);
    i0.ɵɵtext(73, "Cola sincronizada");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(74, "span", 79);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(75, "div", 80)(76, "div", 81)(77, "span", 44);
    i0.ɵɵtext(78);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(79, "span", 82)(80, "b");
    i0.ɵɵtext(81);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(82, "small");
    i0.ɵɵtext(83, "Cuenta personal");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(84, "button", 83);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_84_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.signOut()); });
    i0.ɵɵtext(85, "\u00B7\u00B7\u00B7");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(86, "div", 84);
    i0.ɵɵtext(87, "MI M\u00DASICA ");
    i0.ɵɵelementStart(88, "span");
    i0.ɵɵtext(89, "\u2022");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(90, " ALEXA");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(91, "main", 85)(92, "header", 86)(93, "div", 87)(94, "span");
    i0.ɵɵtext(95, "Ritmo Digital");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(96, "span", 88);
    i0.ɵɵtext(97, "/");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(98, "strong");
    i0.ɵɵtext(99);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(100, "div", 89)(101, "span", 90);
    i0.ɵɵelement(102, "i");
    i0.ɵɵtext(103, " Conectado");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(104, "button", 91);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_104_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.loadDashboard()); });
    i0.ɵɵtext(105, "\u21BB");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(106, "button", 92);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_106_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.syncLibrary()); });
    i0.ɵɵelementStart(107, "span", 93);
    i0.ɵɵtext(108, "\u21BB");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(109, "span", 94);
    i0.ɵɵtext(110);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(111, "button", 95);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_111_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openSearch()); });
    i0.ɵɵelementStart(112, "span");
    i0.ɵɵtext(113, "\u2315");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(114, " Buscar m\u00FAsica");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(115, "div", 96);
    i0.ɵɵconditionalCreate(116, App_Conditional_4_Conditional_116_Template, 7, 1, "div", 97);
    i0.ɵɵconditionalCreate(117, App_Conditional_4_Conditional_117_Template, 4, 1, "div", 98);
    i0.ɵɵconditionalCreate(118, App_Conditional_4_Conditional_118_Template, 1, 0, "app-alexa-logs")(119, App_Conditional_4_Conditional_119_Template, 24, 6, "section", 99)(120, App_Conditional_4_Conditional_120_Template, 37, 5, "section", 100)(121, App_Conditional_4_Conditional_121_Template, 6, 3, "section", 100)(122, App_Conditional_4_Conditional_122_Template, 40, 14, "section", 101)(123, App_Conditional_4_Conditional_123_Template, 21, 3, "section", 102)(124, App_Conditional_4_Conditional_124_Template, 11, 4, "section", 102)(125, App_Conditional_4_Conditional_125_Template, 2, 1, "section", 103)(126, App_Conditional_4_Conditional_126_Template, 44, 9, "section", 104)(127, App_Conditional_4_Conditional_127_Template, 25, 3, "section", 105)(128, App_Conditional_4_Conditional_128_Template, 31, 2, "section", 106)(129, App_Conditional_4_Conditional_129_Template, 79, 4, "section", 107);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(130, "aside", 108)(131, "audio", 109, 0);
    i0.ɵɵlistener("play", function App_Conditional_4_Template_audio_play_131_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.browserPlaying.set(true)); })("pause", function App_Conditional_4_Template_audio_pause_131_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.browserPlaying.set(false)); })("timeupdate", function App_Conditional_4_Template_audio_timeupdate_131_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.updateBrowserTime()); })("loadedmetadata", function App_Conditional_4_Template_audio_loadedmetadata_131_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.updateBrowserTime()); })("durationchange", function App_Conditional_4_Template_audio_durationchange_131_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.updateBrowserTime()); })("ended", function App_Conditional_4_Template_audio_ended_131_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.browserEnded()); })("error", function App_Conditional_4_Template_audio_error_131_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.browserAudioError()); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(133, "div", 110)(134, "span", 111);
    i0.ɵɵconditionalCreate(135, App_Conditional_4_Conditional_135_Template, 1, 1, "img", 112)(136, App_Conditional_4_Conditional_136_Template, 1, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(137, "div")(138, "strong");
    i0.ɵɵtext(139);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(140, "small");
    i0.ɵɵtext(141);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(142, "div", 113)(143, "div", 114)(144, "span", 115);
    i0.ɵɵtext(145, "REPRODUCTOR WEB");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(146, "button", 116);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_146_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.toggleBrowserPlayback()); });
    i0.ɵɵtext(147);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(148, "button", 117);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_148_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.browserNext()); });
    i0.ɵɵtext(149, "\u25B8\u25B8");
    i0.ɵɵelementStart(150, "span");
    i0.ɵɵtext(151, "\u2502");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(152, "div", 118)(153, "span");
    i0.ɵɵtext(154);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(155, "input", 119);
    i0.ɵɵlistener("input", function App_Conditional_4_Template_input_input_155_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.seekBrowser($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(156, "span");
    i0.ɵɵtext(157);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(158, "div", 120)(159, "span", 93);
    i0.ɵɵtext(160, "\u25D6))");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(161, "input", 121);
    i0.ɵɵlistener("input", function App_Conditional_4_Template_input_input_161_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.setBrowserVolume($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(162, "button", 122);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_162_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openQueue()); });
    i0.ɵɵtext(163, "\u224B");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(164, "nav", 123)(165, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_165_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openHome()); });
    i0.ɵɵelementStart(166, "span");
    i0.ɵɵtext(167, "\u2302");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(168, " Inicio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(169, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_169_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openSearch()); });
    i0.ɵɵelementStart(170, "span");
    i0.ɵɵtext(171, "\u2315");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(172, " Buscar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(173, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_173_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openAlbums()); });
    i0.ɵɵelementStart(174, "span");
    i0.ɵɵtext(175, "\u25A6");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(176, " Biblioteca");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(177, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_177_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openStatistics()); });
    i0.ɵɵelementStart(178, "span");
    i0.ɵɵtext(179, "\u25A5");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(180, " Estad\u00EDsticas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(181, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_181_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openPodcasts()); });
    i0.ɵɵelementStart(182, "span");
    i0.ɵɵtext(183, "\u25C9");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(184, " Podcasts");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(185, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_185_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openRadios()); });
    i0.ɵɵelementStart(186, "span");
    i0.ɵɵtext(187, "\u25C9");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(188, " Radios");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(189, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_189_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openLogs()); });
    i0.ɵɵelementStart(190, "span");
    i0.ɵɵtext(191, "\u2637");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(192, " Logs");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(193, "button", 70);
    i0.ɵɵlistener("click", function App_Conditional_4_Template_button_click_193_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openQueue()); });
    i0.ɵɵelementStart(194, "span");
    i0.ɵɵtext(195, "\u224B");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(196, " Cola");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(14);
    i0.ɵɵclassProp("active", ctx_r1.view() === "home");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r1.view() === "search");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r1.view() === "artists");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r1.view() === "albums" || ctx_r1.view() === "album");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r1.view() === "podcasts");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r1.view() === "podcast-latest");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r1.view() === "radios");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r1.view() === "stats");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r1.view() === "logs");
    i0.ɵɵadvance(5);
    i0.ɵɵclassProp("active", ctx_r1.view() === "queue");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.pendingCount());
    i0.ɵɵadvance(13);
    i0.ɵɵtextInterpolate(ctx_r1.auth.email.charAt(0).toUpperCase());
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.auth.email);
    i0.ɵɵadvance(18);
    i0.ɵɵtextInterpolate(ctx_r1.view() === "home" ? "Inicio" : ctx_r1.view() === "artists" ? "Artistas" : ctx_r1.view() === "albums" || ctx_r1.view() === "album" ? "\u00C1lbumes" : ctx_r1.view() === "podcasts" || ctx_r1.view() === "podcast" ? "Podcasts" : ctx_r1.view() === "podcast-latest" ? "\u00DAltimos episodios" : ctx_r1.view() === "radios" ? "Radios" : ctx_r1.view() === "stats" ? "Estad\u00EDsticas" : ctx_r1.view() === "logs" ? "Logs de Alexa" : ctx_r1.view() === "queue" ? "Cola de Alexa" : "Buscar");
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", ctx_r1.loadingQueue());
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("syncing", ctx_r1.syncingLibrary());
    i0.ɵɵproperty("disabled", ctx_r1.syncingLibrary());
    i0.ɵɵattribute("aria-label", ctx_r1.syncingLibrary() ? "Sincronizando biblioteca" : "Sincronizar biblioteca");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.syncingLibrary() ? "Sincronizando\u2026" : "Sincronizar");
    i0.ɵɵadvance(6);
    i0.ɵɵconditional(ctx_r1.error() ? 116 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.notice() ? 117 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.view() === "logs" ? 118 : ctx_r1.view() === "podcast-latest" ? 119 : ctx_r1.view() === "podcasts" ? 120 : ctx_r1.view() === "podcast" ? 121 : ctx_r1.searching() ? 122 : ctx_r1.view() === "artists" ? 123 : ctx_r1.view() === "albums" ? 124 : ctx_r1.view() === "album" ? 125 : ctx_r1.view() === "radios" ? 126 : ctx_r1.view() === "stats" ? 127 : ctx_r1.view() === "queue" ? 128 : 129);
    i0.ɵɵadvance(17);
    i0.ɵɵconditional(ctx_r1.browserTrack()?.artwork_url ? 135 : 136);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.browserTrack()?.title || "Tu m\u00FAsica, aqu\u00ED");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.browserLoading() ? "Preparando audio\u2026" : ctx_r1.browserTrack()?.artist || "Elige algo de tu cola para escuchar");
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", ctx_r1.browserLoading() || !ctx_r1.browserTrack() && !ctx_r1.queue().length);
    i0.ɵɵattribute("aria-label", ctx_r1.browserPlaying() ? "Pausar" : "Reproducir");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.browserPlaying() ? "\u275A\u275A" : "\u25B6");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", !ctx_r1.browserTrack() || ctx_r1.browserLoading());
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.browserTime(ctx_r1.browserPosition()));
    i0.ɵɵadvance();
    i0.ɵɵproperty("max", ctx_r1.browserDuration() || 0)("value", ctx_r1.browserPosition())("disabled", !ctx_r1.browserDuration());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.browserTime(ctx_r1.browserDuration()));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("value", ctx_r1.browserVolume());
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r1.view() === "home");
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r1.view() === "search");
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r1.view() === "albums" || ctx_r1.view() === "artists" || ctx_r1.view() === "album");
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r1.view() === "stats");
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r1.view() === "podcasts" || ctx_r1.view() === "podcast" || ctx_r1.view() === "podcast-latest");
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r1.view() === "radios");
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r1.view() === "logs");
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r1.view() === "queue");
} }
export class App {
    auth = inject(AuthService);
    api = inject(MusicApiService);
    webAudio;
    browserTrack = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "browserTrack" }] : /* istanbul ignore next */ []));
    browserUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "browserUrl" }] : /* istanbul ignore next */ []));
    browserLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "browserLoading" }] : /* istanbul ignore next */ []));
    browserPlaying = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "browserPlaying" }] : /* istanbul ignore next */ []));
    browserPosition = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "browserPosition" }] : /* istanbul ignore next */ []));
    browserDuration = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "browserDuration" }] : /* istanbul ignore next */ []));
    browserVolume = signal(1, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "browserVolume" }] : /* istanbul ignore next */ []));
    episodeLimit = signal(20, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "episodeLimit" }] : /* istanbul ignore next */ []));
    latestLimit = signal(30, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "latestLimit" }] : /* istanbul ignore next */ []));
    latestUnheardOnly = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "latestUnheardOnly" }] : /* istanbul ignore next */ []));
    updatingEpisode = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "updatingEpisode" }] : /* istanbul ignore next */ []));
    browserRequest = 0;
    view = signal('home', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "view" }] : /* istanbul ignore next */ []));
    queue = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "queue" }] : /* istanbul ignore next */ []));
    artists = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "artists" }] : /* istanbul ignore next */ []));
    albums = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "albums" }] : /* istanbul ignore next */ []));
    preferences = signal({}, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "preferences" }] : /* istanbul ignore next */ []));
    radios = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "radios" }] : /* istanbul ignore next */ []));
    podcasts = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "podcasts" }] : /* istanbul ignore next */ []));
    podcastEpisodes = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "podcastEpisodes" }] : /* istanbul ignore next */ []));
    podcastUrl = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "podcastUrl" }] : /* istanbul ignore next */ []));
    podcastLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "podcastLoading" }] : /* istanbul ignore next */ []));
    podcastHasMore = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "podcastHasMore" }] : /* istanbul ignore next */ []));
    podcastRequest = 0;
    selectedPodcast = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedPodcast" }] : /* istanbul ignore next */ []));
    statistics = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statistics" }] : /* istanbul ignore next */ []));
    statisticsLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statisticsLoading" }] : /* istanbul ignore next */ []));
    radioSearch = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "radioSearch" }] : /* istanbul ignore next */ []));
    radioName = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "radioName" }] : /* istanbul ignore next */ []));
    selectedRadioArtists = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedRadioArtists" }] : /* istanbul ignore next */ []));
    editingRadioId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editingRadioId" }] : /* istanbul ignore next */ []));
    savingRadio = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "savingRadio" }] : /* istanbul ignore next */ []));
    selectedArtist = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedArtist" }] : /* istanbul ignore next */ []));
    selectedAlbum = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedAlbum" }] : /* istanbul ignore next */ []));
    artistTracks = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "artistTracks" }] : /* istanbul ignore next */ []));
    albumTracks = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "albumTracks" }] : /* istanbul ignore next */ []));
    collectionTracksLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "collectionTracksLoading" }] : /* istanbul ignore next */ []));
    showAllArtistTracks = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "showAllArtistTracks" }] : /* istanbul ignore next */ []));
    libraryQuery = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "libraryQuery" }] : /* istanbul ignore next */ []));
    artistsLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "artistsLoading" }] : /* istanbul ignore next */ []));
    albumsLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "albumsLoading" }] : /* istanbul ignore next */ []));
    radiosLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "radiosLoading" }] : /* istanbul ignore next */ []));
    skeletonCards = [1, 2, 3, 4, 5, 6];
    pendingCount = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pendingCount" }] : /* istanbul ignore next */ []));
    loadingQueue = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loadingQueue" }] : /* istanbul ignore next */ []));
    syncingLibrary = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "syncingLibrary" }] : /* istanbul ignore next */ []));
    booting = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "booting" }] : /* istanbul ignore next */ []));
    busy = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    notice = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "notice" }] : /* istanbul ignore next */ []));
    linked = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "linked" }] : /* istanbul ignore next */ []));
    pairCode = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pairCode" }] : /* istanbul ignore next */ []));
    pairLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "pairLoading" }] : /* istanbul ignore next */ []));
    query = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "query" }] : /* istanbul ignore next */ []));
    searchType = signal('all', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchType" }] : /* istanbul ignore next */ []));
    searchTracks = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchTracks" }] : /* istanbul ignore next */ []));
    searchEntities = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchEntities" }] : /* istanbul ignore next */ []));
    openActionMenuId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "openActionMenuId" }] : /* istanbul ignore next */ []));
    searchLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchLoading" }] : /* istanbul ignore next */ []));
    searchMore = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchMore" }] : /* istanbul ignore next */ []));
    searchTotal = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchTotal" }] : /* istanbul ignore next */ []));
    searchOffset = signal(0, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searchOffset" }] : /* istanbul ignore next */ []));
    latestEpisodes = computed(() => this.podcastEpisodes().filter(episode => !this.latestUnheardOnly() || !this.isListened(episode)), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "latestEpisodes" }] : /* istanbul ignore next */ []));
    searching = computed(() => this.view() === 'search', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "searching" }] : /* istanbul ignore next */ []));
    editableQueue = computed(() => this.queue().filter(item => !item.locked), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editableQueue" }] : /* istanbul ignore next */ []));
    nowPlaying = computed(() => this.queue().reduce((latest, item) => {
        return item.locked && (!latest || item.index > latest.index) ? item : latest;
    }, null), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "nowPlaying" }] : /* istanbul ignore next */ []));
    dragIndex = null;
    searchTimer;
    librarySearchTimer;
    searchRequestId = 0;
    artistsRequestId = 0;
    albumsRequestId = 0;
    authUnsubscribe;
    queueRefreshTimer;
    queueRefreshInFlight = false;
    constructor() {
        history.scrollRestoration = 'manual';
        this.queueRefreshTimer = setInterval(() => {
            if (this.view() === 'queue' && this.auth.user() && this.linked() && !document.hidden) {
                void this.refreshQueueSilently();
            }
        }, 5000);
        this.authUnsubscribe = this.auth.listen(user => {
            this.booting.set(false);
            if (user)
                void this.loadDashboard().then(() => { if (this.linked())
                    void this.restoreRoute(); });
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
    setRoute(path) {
        if (location.hash !== '#/' + path)
            history.pushState(null, '', '#/' + path);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    onHistoryChange() {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        if (this.auth.user() && this.linked())
            void this.restoreRoute();
    }
    async restoreRoute() {
        const route = location.hash;
        const [page, rawId] = route.replace(/^#\/?/, '').split('/');
        const id = rawId ? decodeURIComponent(rawId) : '';
        try {
            switch (page) {
                case 'buscar':
                    this.openSearch();
                    break;
                case 'artistas':
                case 'albumes':
                    if (id) {
                        const type = page === 'artistas' ? 'artist' : 'album';
                        const tracks = await this.api.getCollectionTracks(type, id);
                        if (location.hash !== route)
                            return;
                        const track = tracks[0];
                        if (!track) {
                            this.error.set('No se encuentra esta colección.');
                            this.view.set(page === 'artistas' ? 'artists' : 'albums');
                            break;
                        }
                        const entity = { id, name: type === 'artist' ? (track.artist || 'Artista') : (track.album || 'Álbum'), artist: track.artist, artwork_url: track.artwork_url };
                        if (type === 'artist')
                            await this.openAlbums(entity);
                        else
                            await this.openAlbum(entity);
                    }
                    else if (page === 'artistas')
                        await this.openArtists();
                    else
                        await this.openAlbums();
                    break;
                case 'podcasts':
                    if (id === 'recientes')
                        await this.openPodcastLatest();
                    else if (/^\d+$/.test(id)) {
                        this.selectedPodcast.set(Number(id));
                        this.view.set('podcast');
                        await this.loadPodcastEpisodes();
                    }
                    else
                        await this.openPodcasts();
                    break;
                case 'radios':
                    await this.openRadios();
                    break;
                case 'estadisticas':
                    await this.openStatistics();
                    break;
                case 'logs':
                    this.openLogs();
                    break;
                case 'cola':
                    this.openQueue();
                    break;
                default: this.openHome();
            }
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
    }
    ngOnDestroy() {
        this.authUnsubscribe?.();
        clearInterval(this.queueRefreshTimer);
        if (this.searchTimer)
            clearTimeout(this.searchTimer);
        if (this.librarySearchTimer)
            clearTimeout(this.librarySearchTimer);
    }
    onGlobalKeydown(event) {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && this.auth.user()) {
            event.preventDefault();
            this.openSearch();
            window.setTimeout(() => document.querySelector('.search-box input')?.focus(), 0);
        }
        if (event.key === 'Escape' && this.openActionMenuId()) {
            this.openActionMenuId.set(null);
            return;
        }
        if (event.key === 'Escape' && this.searching())
            this.openQueue();
    }
    toggleActionMenu(trackId) {
        this.openActionMenuId.update(current => current === trackId ? null : trackId);
    }
    closeActionMenu() { this.openActionMenuId.set(null); }
    entityMenuKey(type, id) { return `${type}:${id ?? ''}`; }
    toggleEntityRandom(type, entity, field) {
        void this.toggleRandomPreference(type, entity.id, field);
        this.closeActionMenu();
    }
    onDocumentClick(event) {
        if (!(event.target instanceof Element) || !event.target.closest('.track-menu-wrap'))
            this.closeActionMenu();
    }
    async signInWithGoogle() {
        this.error.set('');
        this.busy.set(true);
        try {
            await this.auth.signInWithGoogle();
        }
        catch (error) {
            this.error.set(this.auth.message(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    async signOut() {
        await this.auth.signOut();
    }
    async loadDashboard() {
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
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.loadingQueue.set(false);
        }
    }
    async syncLibrary() {
        if (this.syncingLibrary())
            return;
        this.syncingLibrary.set(true);
        this.error.set('');
        try {
            const result = await this.api.syncLibrary();
            if (this.view() === 'artists')
                await this.loadArtists(this.libraryQuery());
            else if (this.view() === 'albums')
                await this.loadAlbums(this.selectedArtist()?.id ?? '', this.libraryQuery());
            else if (this.view() === 'home') {
                await Promise.all([this.loadArtists(''), this.loadAlbums('', '')]);
            }
            else if (this.view() === 'search' && this.query().trim().length >= 2) {
                this.searchRequestId++;
                this.searchLoading.set(false);
                this.searchOffset.set(0);
                await this.search();
            }
            const { tracks, artists, albums, playlists } = result.counts;
            this.notice.set(`Biblioteca sincronizada: ${tracks} canciones, ${albums} álbumes, ${artists} artistas y ${playlists} playlists`);
            window.setTimeout(() => this.notice.set(''), 6000);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.syncingLibrary.set(false);
        }
    }
    openQueue() {
        this.setRoute('cola');
        this.view.set('queue');
        this.error.set('');
        if (this.linked())
            void this.refreshQueueSilently();
    }
    openSearch() { this.setRoute('buscar'); this.view.set('search'); this.error.set(''); }
    openLogs() { this.setRoute('logs'); this.view.set('logs'); this.error.set(''); }
    async openStatistics() {
        this.setRoute('estadisticas');
        this.view.set('stats');
        this.error.set('');
        await this.loadStatistics();
    }
    async loadStatistics() {
        this.statisticsLoading.set(true);
        try {
            this.statistics.set(await this.api.getLibraryStatistics());
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.statisticsLoading.set(false);
        }
    }
    openHome() { this.setRoute('inicio'); this.view.set('home'); this.selectedArtist.set(null); this.selectedAlbum.set(null); this.error.set(''); void this.loadArtists(''); void this.loadAlbums('', ''); }
    async openArtists() {
        this.setRoute('artistas');
        this.libraryQuery.set('');
        this.view.set('artists');
        this.selectedArtist.set(null);
        this.selectedAlbum.set(null);
        await this.loadArtists('');
    }
    async openAlbums(artist = null) {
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
        }
        else {
            this.artistTracks.set([]);
            await this.loadAlbums('', '');
        }
    }
    async openAlbum(album) {
        if (!album.id)
            return;
        this.setRoute('albumes/' + encodeURIComponent(album.id));
        this.selectedAlbum.set(album);
        this.albumTracks.set([]);
        this.view.set('album');
        this.collectionTracksLoading.set(true);
        try {
            this.albumTracks.set(await this.api.getCollectionTracks('album', album.id));
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.collectionTracksLoading.set(false);
        }
    }
    backToAlbums() { void this.openAlbums(this.selectedArtist()); }
    toggleAllArtistTracks() { this.showAllArtistTracks.update(value => !value); }
    async filterLibrary(value, immediate = false) {
        this.libraryQuery.set(value);
        if (this.librarySearchTimer)
            clearTimeout(this.librarySearchTimer);
        if (immediate) {
            if (this.view() === 'artists')
                await this.loadArtists(value);
            else if (this.view() === 'albums')
                await this.loadAlbums(this.selectedArtist()?.id ?? '', value);
            return;
        }
        this.librarySearchTimer = setTimeout(() => {
            if (this.view() === 'artists')
                void this.loadArtists(value);
            else if (this.view() === 'albums')
                void this.loadAlbums(this.selectedArtist()?.id ?? '', value);
        }, 220);
    }
    async playArtist(artist) {
        if (!artist.id)
            return;
        this.closeActionMenu();
        await this.replaceCollection(() => this.api.replaceArtist(artist.id), `La cola se ha sustituido por ${artist.name}`);
    }
    async addArtistNext(artist) {
        if (!artist.id)
            return;
        await this.updateEntityQueue(() => this.api.addArtist(artist.id, this.firstEditableQueueIndex()), `Se ha añadido ${artist.name} a continuación`);
    }
    async addArtistLast(artist) {
        if (!artist.id)
            return;
        await this.updateEntityQueue(() => this.api.addArtist(artist.id), `Se ha añadido ${artist.name} al final de la cola`);
    }
    async playRandomGroup() {
        await this.addCollection(async () => {
            const result = await this.api.addRandomGroup();
            return `Grupo aleatorio: ${result.artist} preparado para Alexa`;
        }, 'Grupo aleatorio preparado para Alexa');
    }
    async toggleRandomPreference(type, id, field) {
        if (!id)
            return;
        const key = `${type}:${id}`;
        const current = this.preferences()[key] ?? { type, id, exclude_group_random: false, exclude_random: false };
        const updated = { ...current, [field]: !current[field] };
        this.preferences.update(items => ({ ...items, [key]: updated }));
        try {
            const saved = await this.api.saveRandomPreference(updated);
            this.preferences.update(items => ({ ...items, [key]: saved }));
        }
        catch (error) {
            this.preferences.update(items => ({ ...items, [key]: current }));
            this.error.set(this.apiMessage(error));
        }
    }
    isExcluded(type, id, field) {
        return id ? Boolean(this.preferences()[`${type}:${id}`]?.[field]) : false;
    }
    async openPodcasts() {
        this.setRoute('podcasts');
        this.view.set('podcasts');
        this.selectedPodcast.set(null);
        await this.loadPodcasts();
    }
    async openPodcastLatest() {
        this.setRoute('podcasts/recientes');
        this.view.set('podcast-latest');
        this.selectedPodcast.set(null);
        await this.loadPodcastEpisodes();
    }
    isListened(episode) { return Number(episode.listened) === 1; }
    podcastForEpisode(episode) {
        return this.podcasts().find(podcast => Number(podcast.id) === Number(episode.podcast_id));
    }
    async setEpisodeListened(id, listened) {
        this.updatingEpisode.set(id);
        try {
            await this.api.setPodcastListened(id, listened);
            this.podcastEpisodes.update(items => items.map(item => Number(item.id) === id ? { ...item, listened } : item));
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.updatingEpisode.set(null);
        }
    }
    async browserEnded() {
        const track = this.browserTrack();
        const id = track?.track_id;
        if (id?.startsWith('podcast:')) {
            const episodeId = Number(id.slice(8));
            if (episodeId > 0)
                await this.setEpisodeListened(episodeId, true);
        }
        if (this.browserTrack() === track)
            await this.browserNext();
    }
    async loadPodcasts() {
        const request = ++this.podcastRequest;
        this.podcastLoading.set(true);
        try {
            const result = await this.api.getPodcasts();
            if (request === this.podcastRequest)
                this.podcasts.set(result.items);
        }
        catch (error) {
            if (request === this.podcastRequest)
                this.error.set(this.apiMessage(error));
        }
        finally {
            if (request === this.podcastRequest)
                this.podcastLoading.set(false);
        }
    }
    async loadPodcastEpisodes(more = false) {
        const request = ++this.podcastRequest;
        if (!more)
            this.podcastEpisodes.set([]);
        this.podcastLoading.set(true);
        try {
            const result = await this.api.getPodcasts(this.selectedPodcast() ?? undefined, more ? this.podcastEpisodes().length : 0, true);
            if (request !== this.podcastRequest)
                return;
            this.podcasts.set(result.items);
            this.podcastEpisodes.update(items => more ? [...items, ...(result.episodes ?? [])] : (result.episodes ?? []));
            this.podcastHasMore.set(!!result.has_more);
        }
        catch (error) {
            if (request === this.podcastRequest)
                this.error.set(this.apiMessage(error));
        }
        finally {
            if (request === this.podcastRequest)
                this.podcastLoading.set(false);
        }
    }
    async addPodcast() {
        const url = this.podcastUrl().trim();
        if (!url || this.busy())
            return;
        this.busy.set(true);
        this.error.set('');
        try {
            await this.api.addPodcast(url);
            this.podcastUrl.set('');
            await this.loadPodcasts();
            this.notice.set('Podcast añadido.');
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    async deletePodcast(podcast) {
        if (!window.confirm(`¿Eliminar «${podcast.title}»? Sus episodios dejarán de estar disponibles en la cola de Alexa.`))
            return;
        this.busy.set(true);
        this.error.set('');
        try {
            await this.api.deletePodcast(podcast.id);
            this.selectedPodcast.set(null);
            await this.loadPodcasts();
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    async togglePodcast(podcast) {
        this.setRoute('podcasts/' + podcast.id);
        this.selectedPodcast.set(Number(podcast.id));
        this.view.set('podcast');
        await this.loadPodcastEpisodes();
    }
    episodesFor(podcast) {
        return this.podcastEpisodes().filter(episode => Number(episode.podcast_id) === Number(podcast.id));
    }
    podcastDate(value) {
        if (!value)
            return 'Fecha desconocida';
        const date = new Date(value.replace(' ', 'T') + (value.includes('T') ? '' : 'Z'));
        return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    }
    async playInBrowser(item) {
        const request = ++this.browserRequest;
        this.browserLoading.set(true);
        try {
            const audio = await this.api.getQueueAudio(item.track_id);
            if (request !== this.browserRequest)
                return;
            this.browserTrack.set(item);
            this.browserPosition.set(0);
            this.browserDuration.set(0);
            this.browserUrl.set(audio.url);
            const player = this.webAudio?.nativeElement;
            if (player) {
                player.src = audio.url;
                await player.play();
            }
        }
        catch {
            if (request === this.browserRequest)
                this.error.set('No se pudo reproducir el audio en este navegador. Comprueba la disponibilidad del archivo.');
        }
        finally {
            if (request === this.browserRequest)
                this.browserLoading.set(false);
        }
    }
    async playPodcastInBrowser(episode) {
        if (this.busy())
            return;
        this.busy.set(true);
        try {
            await this.api.addPodcastEpisode(episode.id);
            await this.loadQueueOnly();
            const item = [...this.queue()].reverse().find(candidate => candidate.track_id === `podcast:${episode.id}`);
            if (item)
                await this.playInBrowser(item);
        }
        catch {
            this.error.set('No se pudo añadir el episodio a la cola.');
        }
        finally {
            this.busy.set(false);
        }
    }
    async toggleBrowserPlayback() {
        const player = this.webAudio?.nativeElement;
        if (!player)
            return;
        if (!this.browserTrack()) {
            const first = this.editableQueue()[0] || this.queue()[0];
            if (first)
                await this.playInBrowser(first);
        }
        else if (player.paused) {
            try {
                await player.play();
            }
            catch {
                this.browserAudioError();
            }
        }
        else
            player.pause();
    }
    updateBrowserTime() {
        const player = this.webAudio?.nativeElement;
        if (!player)
            return;
        this.browserPosition.set(Number.isFinite(player.currentTime) ? player.currentTime : 0);
        this.browserDuration.set(Number.isFinite(player.duration) ? player.duration : 0);
    }
    seekBrowser(event) {
        const player = this.webAudio?.nativeElement;
        if (player)
            player.currentTime = Number(event.target.value);
        this.updateBrowserTime();
    }
    setBrowserVolume(event) {
        const volume = Number(event.target.value);
        this.browserVolume.set(volume);
        if (this.webAudio)
            this.webAudio.nativeElement.volume = volume;
    }
    browserTime(seconds) {
        const whole = Math.max(0, Math.floor(seconds));
        const hours = Math.floor(whole / 3600);
        const minutes = Math.floor(whole / 60) % 60;
        const remaining = String(whole % 60).padStart(2, '0');
        return hours ? `${hours}:${String(minutes).padStart(2, '0')}:${remaining}` : `${minutes}:${remaining}`;
    }
    browserAudioError() {
        if (this.browserTrack())
            this.error.set('No se pudo cargar el audio. El proveedor puede no permitir la reproducción en este navegador.');
    }
    async browserNext() {
        const current = this.browserTrack();
        if (!current)
            return;
        try {
            await this.loadQueueOnly();
            const items = this.queue();
            const index = items.findIndex(item => item.index === current.index && item.track_id === current.track_id);
            if (index >= 0 && items[index + 1])
                await this.playInBrowser(items[index + 1]);
        }
        catch {
            this.error.set('No se pudo actualizar la cola para reproducir el siguiente audio.');
        }
    }
    async queuePodcastEpisode(episode) {
        await this.updateEntityQueue(() => this.api.addPodcastEpisode(episode.id), `«${episode.title}» añadido a la cola`);
    }
    async openRadios() {
        this.setRoute('radios');
        this.view.set('radios');
        this.radioSearch.set('');
        this.startNewRadio();
        await Promise.all([this.loadArtists(''), this.loadRadios()]);
    }
    async loadRadios() {
        this.radiosLoading.set(true);
        try {
            this.radios.set(await this.api.getRadios());
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.radiosLoading.set(false);
        }
    }
    async filterRadioArtists(value) {
        this.radioSearch.set(value);
        await this.loadArtists(value);
    }
    searchRadioArtistsOnEnter(event) {
        event.preventDefault();
        void this.filterRadioArtists(this.radioSearch());
    }
    startNewRadio() {
        this.editingRadioId.set(null);
        this.radioName.set('');
        this.selectedRadioArtists.set([]);
    }
    editRadio(radio) {
        this.editingRadioId.set(radio.id);
        this.radioName.set(radio.name);
        this.selectedRadioArtists.set([...radio.artist_ids]);
    }
    toggleRadioArtist(id) {
        if (!id)
            return;
        this.selectedRadioArtists.update(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]);
    }
    async saveRadio() {
        const name = this.radioName().trim();
        const artist_ids = this.selectedRadioArtists();
        if (!name || !artist_ids.length) {
            this.error.set('Escribe un nombre y selecciona al menos un artista.');
            return;
        }
        this.savingRadio.set(true);
        this.error.set('');
        try {
            await this.api.saveRadio({ name, artist_ids, ...(this.editingRadioId() ? { radio_id: this.editingRadioId() } : {}) });
            await this.loadRadios();
            this.notice.set(`Radio «${name}» guardada.`);
            window.setTimeout(() => this.notice.set(''), 5000);
            this.startNewRadio();
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.savingRadio.set(false);
        }
    }
    async deleteRadio(radio) {
        this.busy.set(true);
        try {
            await this.api.deleteRadio(radio.id);
            this.radios.update(items => items.filter(item => item.id !== radio.id));
            if (this.editingRadioId() === radio.id)
                this.startNewRadio();
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    async playRadio(radio) {
        await this.replaceCollection(() => this.api.replaceRadio(radio.id), `La cola se ha sustituido por la radio «${radio.name}»`);
    }
    async playAlbum(album) {
        if (!album.id)
            return;
        this.closeActionMenu();
        await this.replaceCollection(() => this.api.replaceAlbum(album.id), `La cola se ha sustituido por «${album.name}»`);
    }
    async addAlbumNext(album) {
        if (!album.id)
            return;
        await this.updateEntityQueue(() => this.api.addAlbum(album.id, this.firstEditableQueueIndex()), `Se ha añadido «${album.name}» a continuación`);
    }
    async addAlbumLast(album) {
        if (!album.id)
            return;
        await this.updateEntityQueue(() => this.api.addAlbum(album.id), `Se ha añadido «${album.name}» al final de la cola`);
    }
    async addAlbumTracks(album) {
        if (!album.id)
            return;
        await this.addCollection(() => this.api.addAlbum(album.id), `Álbum «${album.name}» añadido a la cola`);
    }
    async playEntity(entity) {
        if (this.searchType() === 'artist')
            return this.playArtist(entity);
        if (this.searchType() === 'album')
            return this.playAlbum(entity);
        this.showEntityTracks(entity);
    }
    async playTrack(track) {
        await this.addTrack(track);
        if (!this.error())
            this.notice.set(`«${track.title}» añadida a la cola de Alexa`);
    }
    async addTrackNext(track) {
        await this.updateTrackQueue([track.id], this.firstEditableQueueIndex(), `«${track.title}» añadida a continuación`);
    }
    async addTrackLast(track) {
        await this.updateTrackQueue([track.id], undefined, `«${track.title}» añadida al final de la cola`);
    }
    async replaceQueueWithTrack(track) {
        await this.updateTrackQueue([track.id], undefined, `La cola se ha sustituido por «${track.title}»`, true);
    }
    async openTrackArtist(track) {
        if (!track.artist_id)
            return;
        this.closeActionMenu();
        await this.openAlbums({ id: track.artist_id, name: track.artist || 'Artista' });
    }
    async openTrackAlbum(track) {
        if (!track.album_id)
            return;
        this.closeActionMenu();
        await this.openAlbum({ id: track.album_id, name: track.album || 'Álbum', artist: track.artist, artist_id: track.artist_id });
    }
    async playAllSearchResults() { await this.addTracks(this.searchTracks().map(track => track.id)); }
    async loadArtists(q = this.libraryQuery()) {
        const requestId = ++this.artistsRequestId;
        this.artistsLoading.set(true);
        try {
            const response = await this.api.getArtists(q, 60);
            if (requestId === this.artistsRequestId)
                this.artists.set(response.items ?? []);
        }
        catch (error) {
            if (requestId === this.artistsRequestId)
                this.error.set(this.apiMessage(error));
        }
        finally {
            if (requestId === this.artistsRequestId)
                this.artistsLoading.set(false);
        }
    }
    async loadAlbums(artistId = this.selectedArtist()?.id ?? '', q = this.libraryQuery()) {
        const requestId = ++this.albumsRequestId;
        this.albumsLoading.set(true);
        try {
            const response = await this.api.getAlbums(q, artistId, 60);
            if (requestId === this.albumsRequestId)
                this.albums.set(response.items ?? []);
        }
        catch (error) {
            if (requestId === this.albumsRequestId)
                this.error.set(this.apiMessage(error));
        }
        finally {
            if (requestId === this.albumsRequestId)
                this.albumsLoading.set(false);
        }
    }
    async replaceCollection(action, message) {
        this.busy.set(true);
        this.error.set('');
        try {
            await action();
            await this.loadQueueOnly();
            this.notice.set(`${message}. Alexa puede terminar el audio que ya tenía almacenado.`);
            window.setTimeout(() => this.notice.set(''), 6000);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    async addCollection(action, message) {
        this.busy.set(true);
        this.error.set('');
        try {
            const resultMessage = await action();
            await this.loadQueueOnly();
            this.notice.set(`${resultMessage ?? message}. Abre la skill de música en tu Echo para empezar.`);
            window.setTimeout(() => this.notice.set(''), 5000);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    entityArt(entity) { return this.albumArt({ id: entity.id, title: entity.name, album: entity.artist ?? '' }); }
    setSearchType(type) {
        this.searchRequestId++;
        this.searchLoading.set(false);
        this.searchType.set(type);
        this.searchOffset.set(0);
        this.searchTracks.set([]);
        this.searchEntities.set([]);
        if (this.query().trim())
            void this.search();
    }
    onQueryChange(value) {
        this.searchRequestId++;
        this.searchLoading.set(false);
        this.query.set(value);
        this.searchOffset.set(0);
        this.searchTracks.set([]);
        this.searchEntities.set([]);
        if (this.searchTimer)
            clearTimeout(this.searchTimer);
        if (value.trim().length < 2) {
            this.searchTotal.set(0);
            this.searchLoading.set(false);
            return;
        }
        this.searchTimer = setTimeout(() => void this.search(), 220);
    }
    searchOnEnter(event) {
        event.preventDefault();
        if (this.searchTimer)
            clearTimeout(this.searchTimer);
        this.searchRequestId++;
        this.searchLoading.set(false);
        void this.search();
    }
    async search(loadMore = false) {
        const q = this.query().trim();
        if (q.length < 2 || (this.searchLoading() && !loadMore))
            return;
        const requestId = ++this.searchRequestId;
        const offset = loadMore ? this.searchOffset() : 0;
        this.searchLoading.set(true);
        this.error.set('');
        try {
            const response = await this.api.search(q, this.searchType(), 30, offset);
            if (requestId !== this.searchRequestId)
                return;
            const tracks = response.tracks ?? [];
            const entities = this.searchType() === 'artist' ? response.artists
                : this.searchType() === 'album' ? response.albums
                    : this.searchType() === 'playlist' ? response.playlists
                        : this.searchType() === 'genre' ? response.genres : [];
            this.searchTracks.set(loadMore ? [...this.searchTracks(), ...tracks] : tracks);
            this.searchEntities.set(loadMore ? [...this.searchEntities(), ...entities] : entities);
            this.searchOffset.set(offset + (entities.length || tracks.length));
            const totalKey = (this.searchType() === 'all' || this.searchType() === 'track' ? 'tracks' : this.searchType());
            this.searchTotal.set(response.totals?.[totalKey] ?? tracks.length);
        }
        catch (error) {
            if (requestId === this.searchRequestId)
                this.error.set(this.apiMessage(error));
        }
        finally {
            if (requestId === this.searchRequestId)
                this.searchLoading.set(false);
        }
    }
    async addTrack(track) { await this.addTracks([track.id]); }
    showEntityTracks(entity) {
        this.searchType.set('all');
        this.onQueryChange(entity.name);
    }
    hasSearchResults() { return this.searchTracks().length > 0 || this.searchEntities().length > 0; }
    resultLength() { return this.searchType() === 'all' || this.searchType() === 'track' ? this.searchTracks().length : this.searchEntities().length; }
    resultCountLabel() {
        return this.searchType() === 'artist' ? 'artistas' : this.searchType() === 'album' ? 'álbumes'
            : this.searchType() === 'playlist' ? 'playlists' : this.searchType() === 'genre' ? 'géneros' : 'canciones';
    }
    async addTracks(ids) {
        if (!ids.length)
            return;
        this.busy.set(true);
        this.error.set('');
        try {
            await this.api.addTracks(ids);
            await this.loadQueueOnly();
            this.notice.set(ids.length === 1 ? 'Añadida a la cola' : `${ids.length} canciones añadidas`);
            window.setTimeout(() => this.notice.set(''), 2600);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    async updateTrackQueue(ids, position, message, replace = false) {
        if (!ids.length || this.busy())
            return;
        this.closeActionMenu();
        this.busy.set(true);
        this.error.set('');
        try {
            if (replace)
                await this.api.replaceTracks(ids);
            else
                await this.api.addTracks(ids, position);
            await this.loadQueueOnly();
            this.notice.set(`${message}. Abre la skill de música en tu Echo para empezar.`);
            window.setTimeout(() => this.notice.set(''), 5000);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    firstEditableQueueIndex() {
        return this.queue().find(item => !item.locked)?.index ?? this.queue().length;
    }
    async updateEntityQueue(action, message) {
        if (this.busy())
            return;
        this.closeActionMenu();
        this.busy.set(true);
        this.error.set('');
        try {
            await action();
            await this.loadQueueOnly();
            this.notice.set(`${message}. Abre la skill de música en tu Echo para empezar.`);
            window.setTimeout(() => this.notice.set(''), 5000);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    async remove(item) {
        if (item.locked || this.busy())
            return;
        this.busy.set(true);
        this.error.set('');
        try {
            await this.api.removeAt(item.index);
            await this.loadQueueOnly();
            this.notice.set('Canción quitada de la cola');
            window.setTimeout(() => this.notice.set(''), 2600);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    async move(item, delta) {
        const current = this.queue().findIndex(candidate => candidate.index === item.index);
        const destination = current + delta;
        const target = this.queue()[destination];
        if (!target || item.locked || target.locked || this.busy())
            return;
        await this.reorder(item.index, target.index);
    }
    startDrag(event, item) {
        if (item.locked) {
            event.preventDefault();
            return;
        }
        this.dragIndex = item.index;
        event.dataTransfer?.setData('text/plain', String(item.index));
        if (event.dataTransfer)
            event.dataTransfer.effectAllowed = 'move';
    }
    allowDrop(event) { event.preventDefault(); if (event.dataTransfer)
        event.dataTransfer.dropEffect = 'move'; }
    async dropOn(event, target) {
        event.preventDefault();
        const from = this.dragIndex ?? Number(event.dataTransfer?.getData('text/plain'));
        this.dragIndex = null;
        if (!Number.isFinite(from) || target.locked || from === target.index)
            return;
        await this.reorder(from, target.index);
    }
    async clearPending() {
        if (this.pendingCount() === 0 || this.busy())
            return;
        this.busy.set(true);
        this.error.set('');
        try {
            await this.api.clearQueue();
            await this.loadQueueOnly();
            this.notice.set('Cola pendiente vaciada');
            window.setTimeout(() => this.notice.set(''), 2600);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    async startPairing() {
        this.pairLoading.set(true);
        this.error.set('');
        try {
            const result = await this.api.startPairing();
            this.pairCode.set(result.code);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.pairLoading.set(false);
        }
    }
    async checkPairing() {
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
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.pairLoading.set(false);
        }
    }
    async unpair() {
        this.busy.set(true);
        this.error.set('');
        try {
            await this.api.unpair();
            this.linked.set(false);
            this.pairCode.set('');
            this.queue.set([]);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    trackByIndex(_, item) { return item.index; }
    trackById(_, track) { return track.id; }
    duration(value) {
        const seconds = Number(value ?? 0);
        if (!seconds)
            return '—';
        return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
    }
    formatListeningTime(value) {
        const totalMinutes = Math.floor(Math.max(0, value) / 60);
        const hours = Math.floor(totalMinutes / 60);
        if (hours >= 24)
            return `${Math.floor(hours / 24).toLocaleString('es-ES')} d ${hours % 24} h`;
        if (hours > 0)
            return `${hours} h ${totalMinutes % 60} min`;
        return `${totalMinutes} min`;
    }
    formatStatsMonth(value) {
        const [year, month] = value.split('-').map(Number);
        const label = new Intl.DateTimeFormat('es-ES', { month: 'short' }).format(new Date(year, month - 1, 1));
        return `${label} ${String(year).slice(-2)}`;
    }
    formatStatsDate(value) {
        if (!value)
            return 'fecha desconocida';
        const date = new Date(value.includes('T') ? value : `${value.replace(' ', 'T')}Z`);
        return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' }).format(date);
    }
    statsShare(value, maximum) {
        return maximum > 0 ? Math.max(4, Math.round(value / maximum * 100)) : 0;
    }
    maxTimelineCount(stats) {
        return stats.timeline.reduce((max, month) => Math.max(max, month.finished, month.ignored), 0);
    }
    albumArt(track) {
        const colors = ['mint', 'peach', 'lilac', 'blue', 'yellow'];
        const source = `${track.id ?? track.track_id ?? ''}${track.title}${track.album ?? ''}`;
        let hash = 0;
        for (const char of source)
            hash = (hash * 31 + char.charCodeAt(0)) | 0;
        return colors[Math.abs(hash) % colors.length];
    }
    async reorder(from, to) {
        this.busy.set(true);
        this.error.set('');
        try {
            await this.api.reorder(from, to);
            await this.loadQueueOnly();
            this.notice.set('Orden actualizado');
            window.setTimeout(() => this.notice.set(''), 2000);
        }
        catch (error) {
            this.error.set(this.apiMessage(error));
        }
        finally {
            this.busy.set(false);
        }
    }
    async loadQueueOnly() {
        const queue = await this.api.getQueue();
        this.queue.set(queue.items ?? []);
        this.pendingCount.set(queue.pending_count ?? queue.items?.filter(item => !item.locked).length ?? 0);
    }
    async refreshQueueSilently() {
        if (this.queueRefreshInFlight || this.view() !== 'queue' || !this.auth.user() || !this.linked())
            return;
        this.queueRefreshInFlight = true;
        try {
            await this.loadQueueOnly();
        }
        catch {
            // Keep the current queue visible; the next interval will retry.
        }
        finally {
            this.queueRefreshInFlight = false;
        }
    }
    apiMessage(error) {
        const message = error instanceof Error ? error.message : '';
        if (message.includes('NO_ARTIST_WITH_ENOUGH_TRACKS'))
            return 'No hay ningún artista con más de 10 canciones en tu biblioteca.';
        if (message.includes('ALEXA_NOT_PAIRED'))
            return 'Vincula esta cuenta con Alexa para gestionar la cola.';
        if (message.includes('QUEUE_POSITION_LOCKED'))
            return 'Alexa ya ha recibido esa canción. La cola se ha actualizado.';
        if (message.includes('AUTH_REQUIRED'))
            return 'La sesión ha caducado. Vuelve a iniciar sesión.';
        return message || 'No se ha podido conectar con la API. Comprueba la conexión e inténtalo de nuevo.';
    }
    static ɵfac = function App_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || App)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: App, selectors: [["app-root"]], viewQuery: function App_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(_c0, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.webAudio = _t.first);
        } }, hostBindings: function App_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("popstate", function App_popstate_HostBindingHandler() { return ctx.onHistoryChange(); }, i0.ɵɵresolveWindow)("keydown", function App_keydown_HostBindingHandler($event) { return ctx.onGlobalKeydown($event); }, i0.ɵɵresolveDocument)("click", function App_click_HostBindingHandler($event) { return ctx.onDocumentClick($event); }, i0.ɵɵresolveDocument);
        } }, decls: 5, vars: 1, consts: [["webAudio", ""], ["searchInput", ""], ["aria-label", "Cargando", 1, "boot-screen"], [1, "setup-screen"], [1, "login-screen"], [1, "pair-screen"], [1, "app-shell"], [1, "brand-mark"], [1, "boot-label"], [1, "setup-card"], [1, "eyebrow"], [1, "setup-copy"], [1, "setup-note"], [1, "dot"], ["aria-label", "Gestor de m\u00FAsica", 1, "login-art"], [1, "art-top"], [1, "brand"], [1, "art-status"], [1, "art-center"], [1, "vinyl"], [1, "vinyl-groove"], [1, "vinyl-label"], [1, "floating-note", "note-one"], [1, "floating-note", "note-two"], [1, "art-caption"], [1, "art-footer"], [1, "login-side"], [1, "login-mobile-brand"], [1, "login-form"], [1, "login-intro"], ["role", "alert", 1, "inline-error"], ["type", "button", 1, "button", "google-submit", 3, "click", "disabled"], [1, "login-foot"], [1, "login-bottom"], [1, "spinner"], ["viewBox", "0 0 48 48", "aria-hidden", "true", 1, "google-mark"], ["fill", "#EA4335", "d", "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"], ["fill", "#4285F4", "d", "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.92c-.58 2.96-2.26 5.48-4.77 7.18l7.73 6C44.39 38.02 46.98 31.92 46.98 24.55Z"], ["fill", "#FBBC05", "d", "M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"], ["fill", "#34A853", "d", "M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"], [1, "button-arrow"], [1, "pair-topbar"], [1, "brand", 3, "click"], [1, "account-pill", 3, "click"], [1, "avatar"], [1, "logout-icon"], [1, "pair-card"], [1, "pair-illustration"], [1, "echo-ring", "ring-a"], [1, "echo-ring", "ring-b"], [1, "echo-device"], [1, "echo-light"], [1, "echo-line"], [1, "pair-orbit"], [1, "pair-copy"], [1, "pair-code-wrap"], [1, "button", "primary", "pair-start", 3, "disabled"], ["role", "alert", 1, "inline-error", "centered"], [1, "pair-expiry"], [1, "pair-bottom"], [1, "pair-step"], [1, "pair-code"], [1, "pair-instructions"], [1, "button", "primary", "pair-check", 3, "click", "disabled"], [1, "text-button", 3, "click"], [1, "button", "primary", "pair-start", 3, "click", "disabled"], [1, "sidebar"], [1, "brand", "sidebar-brand", 3, "click"], [1, "sidebar-label"], ["aria-label", "Navegaci\u00F3n principal", 1, "main-nav"], [3, "click"], [1, "nav-icon"], [1, "nav-icon", "search-icon"], [1, "nav-icon", "queue-icon"], [1, "nav-count"], [1, "sidebar-device"], [1, "device-orb"], [1, "device-title"], [1, "device-subtitle"], [1, "online-dot"], [1, "sidebar-bottom"], [1, "sidebar-user"], [1, "user-details"], ["aria-label", "Cerrar sesi\u00F3n", "title", "Cerrar sesi\u00F3n", 1, "more-button", 3, "click"], [1, "sidebar-version"], [1, "main-area"], [1, "topbar"], [1, "breadcrumbs"], [1, "crumb-slash"], [1, "top-actions"], [1, "connection-label"], ["aria-label", "Actualizar cola", "title", "Actualizar cola", 1, "icon-button", "refresh-button", 3, "click", "disabled"], ["title", "Sincronizar biblioteca", 1, "button", "sync-library-button", 3, "click", "disabled"], ["aria-hidden", "true"], [1, "sync-library-label"], [1, "button", "small-search", 3, "click"], [1, "content-wrap"], ["role", "alert", 1, "global-error"], ["role", "status", 1, "toast"], [1, "catalog-view", "podcast-latest-view"], [1, "catalog-view", "podcast-view"], [1, "search-view"], [1, "catalog-view"], [1, "catalog-view", "album-detail-view"], [1, "catalog-view", "radios-view"], [1, "stats-view"], [1, "queue-view"], [1, "home-view"], ["aria-label", "Reproductor web", 1, "browser-player"], ["preload", "metadata", 3, "play", "pause", "timeupdate", "loadedmetadata", "durationchange", "ended", "error"], [1, "browser-player-info"], [1, "browser-player-art"], ["alt", "", 3, "src"], [1, "player-center"], [1, "player-controls"], [1, "player-label"], [1, "player-play", 3, "click", "disabled"], ["aria-label", "Siguiente audio", "title", "Siguiente", 1, "player-skip", 3, "click", "disabled"], [1, "player-progress"], ["type", "range", "min", "0", "step", "1", "aria-label", "Posici\u00F3n de reproducci\u00F3n", 3, "input", "max", "value", "disabled"], [1, "player-extra"], ["type", "range", "min", "0", "max", "1", "step", "0.05", "aria-label", "Volumen", 3, "input", "value"], ["aria-label", "Abrir cola", "title", "Abrir cola", 3, "click"], ["aria-label", "Navegaci\u00F3n m\u00F3vil", 1, "mobile-nav"], ["aria-label", "Cerrar aviso", 3, "click"], [1, "page-heading", "latest-heading"], [1, "button", "episode-queue", 3, "click"], [1, "latest-toolbar"], [1, "latest-filter", 3, "click"], [1, "podcast-empty"], ["role", "status", "aria-label", "Cargando episodios", 1, "search-skeleton"], [1, "button", "episode-queue"], [1, "latest-list"], [1, "latest-episode", 3, "listened"], [1, "podcast-more"], [1, "latest-episode"], [1, "latest-art"], ["alt", "", "loading", "lazy", 3, "src"], [1, "latest-copy"], [1, "latest-show"], [1, "latest-meta"], [1, "listened-badge"], [1, "episode-actions"], [1, "button", "episode-play", 3, "click", "disabled"], ["title", "A\u00F1adir a la cola", 1, "episode-icon-action", 3, "click", "disabled"], [1, "episode-status", 3, "click", "disabled", "title"], [1, "podcast-more", 3, "click"], [1, "search-skeleton-row"], [1, "skeleton", "skeleton-cover"], [1, "skeleton", "skeleton-line"], [1, "skeleton", "skeleton-button"], [1, "podcast-hero"], ["aria-hidden", "true", 1, "podcast-hero-icon"], [1, "podcast-form", 3, "submit"], ["for", "podcast-url"], [1, "podcast-form-controls"], ["id", "podcast-url", "type", "url", "required", "", "placeholder", "https://ejemplo.com/feed.xml", "name", "podcastUrl", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "button", "primary", 3, "disabled"], [1, "podcast-list-heading"], [1, "podcast-heading-actions"], [1, "podcast-latest-link", 3, "click"], ["role", "status", "aria-label", "Cargando podcasts", 1, "album-grid", "skeleton-grid"], ["role", "list", 1, "album-grid", "podcast-grid"], [1, "album-card", "skeleton-card"], [1, "skeleton", "skeleton-line", "skeleton-title"], [1, "skeleton", "skeleton-line", "skeleton-meta"], ["role", "listitem", 1, "album-card", "podcast-grid-card"], [1, "album-cover", "podcast-cover", 3, "click"], [1, "album-title-link", 3, "click"], [1, "podcast-grid-meta"], [1, "collection-view", 3, "click"], [1, "text-button", "podcast-grid-delete", 3, "click", "disabled"], [1, "podcast-card"], [1, "podcast-header"], [1, "podcast-art"], [1, "podcast-details"], [1, "podcast-episodes"], [1, "podcast-episode"], [1, "podcast-no-episodes"], [1, "button", "episode-queue", 3, "click", "disabled"], [1, "page-heading", "search-heading"], [1, "heading-ornament"], [1, "search-box"], [1, "search-glyph"], ["autofocus", "", "type", "search", "name", "librarySearch", "placeholder", "\u00BFQu\u00E9 te apetece escuchar?", "aria-label", "Buscar en tu biblioteca", 3, "ngModelChange", "keydown.enter", "ngModel"], ["aria-label", "Tipo de b\u00FAsqueda", 1, "filter-row"], [1, "search-empty", "prompt-empty"], ["role", "status", "aria-label", "Buscando en tu biblioteca", 1, "search-skeleton"], [1, "search-empty"], [1, "search-prompt-art"], [1, "suggestion-chips"], [1, "empty-note"], [1, "result-heading"], [1, "button", "add-all", 3, "disabled"], ["role", "list", 1, "result-list", "entity-list"], ["role", "list", 1, "result-list"], ["role", "status", "aria-label", "Cargando m\u00E1s resultados", 1, "search-skeleton"], [1, "load-more"], [1, "button", "add-all", 3, "click", "disabled"], ["role", "listitem", 1, "entity-row"], [1, "entity-glyph"], ["loading", "lazy", 3, "src", "alt"], [1, "track-info"], [1, "entity-action", "secondary-entity-action", 3, "aria-label"], ["title", "Sustituye toda la cola de Alexa", 1, "entity-action", 3, "click", "disabled"], [1, "random-flags"], ["title", "No contar en Grupo aleatorio", 3, "click"], ["title", "No contar en Aleatorio", 3, "click"], [1, "track-menu-wrap", "entity-menu-wrap"], [1, "track-menu-trigger", 3, "click", "disabled"], ["role", "menu", 1, "track-menu"], ["role", "menuitem", 3, "click"], ["role", "menuitem", 3, "click", "disabled"], [1, "entity-action", "secondary-entity-action", 3, "click", "aria-label"], ["role", "listitem", 1, "result-row"], [1, "result-number"], [1, "cover-art"], [1, "track-album"], [1, "track-duration"], [1, "random-flags", "compact-random-flags"], ["title", "Reproducir en Alexa", 1, "add-track", 3, "click", "disabled"], [1, "track-menu-wrap"], ["role", "menuitem"], [1, "load-more", 3, "click"], [1, "catalog-intro", "artist-catalog-intro"], [1, "catalog-count"], [1, "catalog-search"], ["type", "search", "placeholder", "Buscar artistas", "aria-label", "Buscar artistas", 3, "ngModelChange", "keydown.enter", "ngModel"], ["role", "status", "aria-label", "Cargando artistas", 1, "artist-grid", "skeleton-grid"], ["role", "list", 1, "artist-grid"], [1, "artist-card", "skeleton-card"], [1, "skeleton", "skeleton-circle"], ["role", "listitem", 1, "artist-card"], [1, "track-menu-wrap", "card-entity-menu"], [1, "artist-avatar", 3, "click"], [1, "artist-name", 3, "click"], [1, "artist-meta"], [1, "collection-play", 3, "click", "disabled"], [1, "random-flags", "card-random-flags"], [1, "artist-spotlight"], [1, "catalog-intro", "album-catalog-intro"], ["type", "search", "placeholder", "Buscar \u00E1lbumes", "aria-label", "Buscar \u00E1lbumes", 3, "ngModelChange", "keydown.enter", "ngModel"], ["role", "status", "aria-label", "Cargando \u00E1lbumes", 1, "album-grid", "skeleton-grid"], ["role", "list", 1, "album-grid"], [1, "collection-tracks-section"], [1, "spotlight-art"], [1, "spotlight-copy"], [1, "spotlight-actions"], [1, "button", "primary", 3, "click", "disabled"], [1, "button", "secondary", 3, "click"], ["aria-hidden", "true", 1, "spotlight-orbit"], ["role", "listitem", 1, "album-card"], [1, "album-cover", 3, "click"], [1, "home-section-head"], ["role", "status", "aria-label", "Cargando canciones", 1, "search-skeleton"], [1, "collection-loading"], ["role", "list", 1, "result-list", "collection-track-list"], [1, "track-add-button", 3, "click", "disabled"], [1, "text-button", "collection-back", 3, "click"], [1, "artist-spotlight", "album-spotlight"], [1, "button", "secondary", 3, "click", "disabled"], [1, "page-heading"], [1, "radio-layout"], [1, "radio-editor"], [1, "radio-editor-head"], [1, "radio-name-field"], ["type", "text", "maxlength", "80", "placeholder", "Por ejemplo, Indie para trabajar", 3, "ngModelChange", "ngModel"], ["type", "search", "placeholder", "Buscar artistas para a\u00F1adir", "aria-label", "Buscar artistas para la radio", 3, "ngModelChange", "keydown.enter", "ngModel"], [1, "radio-artist-list"], [1, "radio-editor-footer"], [1, "saved-radios"], ["role", "status", "aria-label", "Cargando radios", 1, "radio-skeleton-list"], [1, "radio-skeleton-row"], [1, "skeleton", "skeleton-check"], [1, "radio-artist-choice", 3, "selected"], [1, "radio-artist-choice", 3, "click"], [1, "radio-check"], [1, "radio-skeleton-saved"], [1, "saved-radio"], [1, "saved-radio-icon"], ["title", "Sustituye toda la cola de Alexa", 1, "entity-action", "radio-play", 3, "click", "disabled"], [1, "radio-edit", 3, "click", "aria-label"], [1, "radio-edit", 3, "click", "disabled", "aria-label"], [1, "stats-hero"], ["aria-hidden", "true", 1, "stats-hero-art"], [1, "stats-disc"], ["aria-label", "Actualizar estad\u00EDsticas", "title", "Actualizar estad\u00EDsticas", 1, "stats-refresh", 3, "click", "disabled"], [1, "stats-load-error"], ["role", "status", "aria-label", "Calculando estad\u00EDsticas", 1, "stats-kpis", "stats-skeleton"], [1, "stats-kpi"], ["aria-hidden", "true", 1, "stats-panels", "stats-skeleton-panels"], [1, "stats-panel"], [1, "stats-kpis"], [1, "stats-kpi", "ignored-kpi"], [1, "stats-kpi", "accent-kpi"], [1, "stats-panels"], [1, "stats-panel", "stats-chart-panel", "listening-timeline"], [1, "stats-panel-head"], [1, "legend-played"], [1, "legend-ignored"], [1, "listening-chart"], [1, "stats-empty"], [1, "stats-panel", "stats-ranking"], [1, "stats-rank-list"], [1, "stats-panel", "stats-ranking", "recent-panel"], [1, "listening-month"], [1, "listening-bars"], [1, "listened-bar", 3, "title"], [1, "ignored-bar", 3, "title"], [1, "stats-rank-row"], [1, "stats-rank-number"], [1, "stats-rank-art", "artist-rank-art"], [1, "stats-rank-info"], [1, "stats-rank-art", "album-rank-art"], [1, "recent-status"], [1, "page-heading", "queue-heading"], [1, "queue-heading-actions"], [1, "button", "add-music", 3, "click"], ["aria-label", "Vaciar cola pendiente", "title", "Vaciar cola pendiente", 1, "icon-button", "more-queue", 3, "click", "disabled"], ["role", "status", "aria-label", "Sincronizando la cola", 1, "queue-skeleton"], [1, "queue-empty"], [1, "queue-footer"], [1, "queue-skeleton-row"], [1, "empty-record"], [1, "button", "primary", 3, "click"], [1, "now-playing"], [1, "queue-section-head"], [1, "clear-button", 3, "disabled"], [1, "queue-tail-empty"], ["role", "list", "aria-label", "Canciones pendientes", 1, "queue-list"], [1, "queue-hint"], [1, "playing-cover"], [1, "playing-bars"], [1, "playing-info"], [1, "sound-dot"], [1, "now-playing-duration"], [1, "clear-button", 3, "click", "disabled"], ["role", "listitem", "draggable", "true", 1, "queue-row"], ["role", "listitem", "draggable", "true", 1, "queue-row", 3, "dragstart", "dragover", "drop"], ["aria-label", "Arrastrar para reordenar", "title", "Arrastrar para reordenar", 1, "drag-handle"], [1, "queue-number"], [1, "cover-art", "small-cover"], [1, "row-actions"], ["title", "Escuchar aqu\u00ED", 3, "click", "disabled"], ["aria-label", "Subir canci\u00F3n", "title", "Subir", 3, "click", "disabled"], ["aria-label", "Bajar canci\u00F3n", "title", "Bajar", 3, "click", "disabled"], ["title", "Quitar de la cola", 1, "remove-track", 3, "click", "disabled"], [1, "home-hero"], [1, "hero-copy"], [1, "button", "hero-button", 3, "click"], [1, "hero-art"], [1, "hero-disc"], [1, "hero-glow"], [1, "home-shortcuts"], [1, "shortcut-icon", "albums-icon"], [1, "shortcut-icon", "artists-icon"], ["aria-label", "Reproducir un grupo aleatorio con m\u00E1s de 10 canciones", 1, "random-group-shortcut", 3, "click", "disabled"], [1, "shortcut-icon", "random-group-icon"], [1, "shortcut-icon", "queue-shortcut"], ["role", "status", "aria-label", "Cargando \u00E1lbumes", 1, "album-grid", "home-albums", "skeleton-grid"], [1, "album-grid", "home-albums"], [1, "home-section-head", "artist-home-head"], ["role", "status", "aria-label", "Cargando artistas", 1, "artist-grid", "home-artists", "skeleton-grid"], [1, "artist-grid", "home-artists"], [1, "album-card"], [1, "album-cover"], ["title", "Sustituye toda la cola de Alexa", 1, "play-fab", 3, "click", "disabled"], [1, "artist-card"]], template: function App_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, App_Conditional_0_Template, 7, 0, "main", 2)(1, App_Conditional_1_Template, 23, 0, "main", 3)(2, App_Conditional_2_Template, 59, 3, "main", 4)(3, App_Conditional_3_Template, 46, 5, "main", 5)(4, App_Conditional_4_Template, 197, 62, "div", 6);
        } if (rf & 2) {
            i0.ɵɵconditional(ctx.booting() ? 0 : !ctx.auth.configured ? 1 : !ctx.auth.user() ? 2 : !ctx.linked() ? 3 : 4);
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MaxLengthValidator, i1.NgModel, i1.NgForm, AlexaLogs], styles: ["[_nghost-%COMP%] { display: block; min-height: 100dvh; }\n\n.brand-mark[_ngcontent-%COMP%] { display: inline-flex; align-items: center; justify-content: center; gap: 3px; width: 27px; height: 24px; }\n.brand-mark[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: block; width: 4px; border-radius: 4px; background: currentColor; }\n.brand-mark[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(1) { height: 11px; opacity: .62; }.brand-mark[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(2) { height: 21px; }.brand-mark[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:nth-child(3) { height: 15px; opacity: .78; }\n.eyebrow[_ngcontent-%COMP%] { margin: 0; color: #a7a7a7; font-size: .67rem; line-height: 1.4; font-weight: 760; letter-spacing: .14em; }\nbutton[_ngcontent-%COMP%], input[_ngcontent-%COMP%] { font: inherit; }\nbutton[_ngcontent-%COMP%] { cursor: pointer; -webkit-tap-highlight-color: transparent; }\nbutton[_ngcontent-%COMP%]:disabled { cursor: default; opacity: .45; }\n.button[_ngcontent-%COMP%] { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 44px; padding: 0 18px; border: 0; border-radius: 999px; font-size: .81rem; font-weight: 720; transition: transform .15s, background .18s, box-shadow .18s; }\n.button[_ngcontent-%COMP%]:active, .icon-button[_ngcontent-%COMP%]:active, .play-fab[_ngcontent-%COMP%]:active { transform: scale(.96); }\n.button.primary[_ngcontent-%COMP%] { color: #111; background: #1ed760; }.button.primary[_ngcontent-%COMP%]:hover { background: #3be477; }\n.spinner[_ngcontent-%COMP%] { display: inline-block; width: 15px; height: 15px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: _ngcontent-%COMP%_spin .7s linear infinite; }\n@keyframes _ngcontent-%COMP%_spin { to { transform: rotate(360deg); } }\n\n\n.boot-screen[_ngcontent-%COMP%], .setup-screen[_ngcontent-%COMP%], .login-screen[_ngcontent-%COMP%], .pair-screen[_ngcontent-%COMP%] { min-height: 100dvh; }\n.boot-screen[_ngcontent-%COMP%] { display: grid; place-content: center; justify-items: center; gap: 14px; color: #1ed760; background: #090b0a; }.boot-label[_ngcontent-%COMP%] { color: #a7a7a7; font-size: .82rem; }\n.setup-screen[_ngcontent-%COMP%] { display: grid; place-items: center; padding: 24px; color: #f7f7f7; background: #090b0a; }.setup-card[_ngcontent-%COMP%] { width: min(100%, 520px); padding: 48px; border: 1px solid #303330; border-radius: 20px; background: #151715; }.setup-card[_ngcontent-%COMP%]    > .brand-mark[_ngcontent-%COMP%] { margin-bottom: 34px; color: #1ed760; }.setup-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 12px 0; font-size: clamp(2.4rem, 6vw, 3.4rem); letter-spacing: -.06em; line-height: 1; }.setup-copy[_ngcontent-%COMP%] { color: #b3b3b3; line-height: 1.7; }.setup-copy[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] { color: #1ed760; }.setup-note[_ngcontent-%COMP%] { display: flex; gap: 9px; margin-top: 25px; padding-top: 16px; border-top: 1px solid #303330; color: #a7a7a7; font-size: .73rem; }.dot[_ngcontent-%COMP%] { width: 7px; height: 7px; margin-top: 4px; border-radius: 50%; background: #1ed760; }\n.login-screen[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr 1fr; color: #f7f7f7; background: #090b0a; }.login-art[_ngcontent-%COMP%] { position: relative; display: flex; flex-direction: column; justify-content: space-between; min-height: 100dvh; overflow: hidden; padding: 34px 42px; background: radial-gradient(ellipse at 48% 50%, #215337, #123721 54%, #07140b); }.login-art[_ngcontent-%COMP%]::before { position: absolute; inset: 14% -10% -24%; border: 1px solid #b3ffc01c; border-radius: 50%; box-shadow: 0 0 0 40px #b3ffc008, 0 0 0 90px #b3ffc006; content: ''; }.art-top[_ngcontent-%COMP%], .art-footer[_ngcontent-%COMP%], .brand[_ngcontent-%COMP%] { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; }.brand[_ngcontent-%COMP%] { justify-content: flex-start; gap: 10px; color: inherit; text-decoration: none; font-size: .72rem; font-weight: 800; letter-spacing: .13em; }.brand-mark[_ngcontent-%COMP%] { color: #1ed760; }.art-status[_ngcontent-%COMP%], .art-footer[_ngcontent-%COMP%] { color: #c4d9c9; font-size: .61rem; letter-spacing: .12em; }.art-status[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 8px; }.art-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .online-dot[_ngcontent-%COMP%] { width: 6px; height: 6px; border-radius: 50%; background: #1ed760; box-shadow: 0 0 0 4px #1ed76021; }.art-center[_ngcontent-%COMP%] { position: relative; z-index: 1; display: flex; align-items: center; flex-direction: column; }.vinyl[_ngcontent-%COMP%] { position: relative; display: grid; place-items: center; width: clamp(210px, 27vw, 340px); aspect-ratio: 1; border-radius: 50%; background: repeating-radial-gradient(circle, #202420 0 2px, #161a17 3px 6px, #252925 7px 9px); box-shadow: 0 28px 80px #0009; }.vinyl-groove[_ngcontent-%COMP%] { position: absolute; inset: 14%; border: 1px solid #ffffff14; border-radius: 50%; }.vinyl-label[_ngcontent-%COMP%] { display: grid; place-items: center; width: 30%; aspect-ratio: 1; border: 5px solid #1a211b; border-radius: 50%; color: #102619; background: #1ed760; }.art-caption[_ngcontent-%COMP%] { margin: 32px 0 0; text-align: center; font-family: Georgia, serif; font-size: clamp(1.7rem, 3vw, 2.5rem); line-height: 1.1; }.floating-note[_ngcontent-%COMP%] { position: absolute; color: #1ed760; font-family: Georgia, serif; }.note-one[_ngcontent-%COMP%] { top: 1%; right: 18%; font-size: 2.3rem; }.note-two[_ngcontent-%COMP%] { top: 34%; left: 18%; font-size: 1.7rem; }\n.login-side[_ngcontent-%COMP%] { position: relative; display: flex; align-items: center; justify-content: center; min-height: 100dvh; padding: 60px 10%; background: linear-gradient(145deg, #151715, #090b0a 72%); }.login-form[_ngcontent-%COMP%] { display: flex; flex-direction: column; width: min(100%, 370px); }.login-form[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 13px 0 9px; font-size: clamp(2.4rem, 4vw, 3.1rem); letter-spacing: -.06em; }.login-intro[_ngcontent-%COMP%] { margin: 0 0 31px; color: #a7a7a7; font-size: .9rem; }.login-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { margin: 16px 0 8px; color: #d0d0d0; font-size: .73rem; font-weight: 700; }.login-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { width: 100%; height: 49px; padding: 0 14px; border: 1px solid #535653; border-radius: 7px; outline: none; color: #fff; background: #202320; font-size: .85rem; }.login-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .search-box[_ngcontent-%COMP%]:focus-within, .catalog-search[_ngcontent-%COMP%]:focus-within { border-color: #1ed760; box-shadow: 0 0 0 2px #1ed76033; }.google-submit[_ngcontent-%COMP%] { width: 100%; min-height: 51px; margin-top: 26px; border: 1px solid #727772; color: #fff; background: transparent; }.google-submit[_ngcontent-%COMP%]:hover { border-color: #fff; }.google-mark[_ngcontent-%COMP%] { width: 19px; height: 19px; }.button-arrow[_ngcontent-%COMP%] { margin-left: auto; }.login-foot[_ngcontent-%COMP%] { margin: 17px 0 0; color: #777; text-align: center; font-size: .67rem; }.login-bottom[_ngcontent-%COMP%] { position: absolute; right: 10%; bottom: 28px; left: 10%; display: flex; justify-content: space-between; color: #737773; font-size: .56rem; letter-spacing: .12em; }.login-mobile-brand[_ngcontent-%COMP%] { display: none; }.inline-error[_ngcontent-%COMP%] { display: flex; align-items: flex-start; gap: 8px; margin: 15px 0 0; color: #ff938d; font-size: .75rem; line-height: 1.5; }.inline-error[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { display: grid; place-items: center; flex: 0 0 16px; height: 16px; border-radius: 50%; color: #111; background: #ff8278; font-size: .65rem; font-weight: 800; }\n.pair-screen[_ngcontent-%COMP%] { display: flex; flex-direction: column; min-height: 100dvh; padding: 26px clamp(20px, 5vw, 74px) 20px; color: #f7f7f7; background: #090b0a; }.pair-topbar[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: space-between; }.pair-topbar[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%] { cursor: pointer; }.account-pill[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 9px; padding: 6px 12px 6px 6px; border: 1px solid #343734; border-radius: 30px; color: #c8c8c8; background: #171917; font-size: .7rem; }.avatar[_ngcontent-%COMP%] { display: grid; place-items: center; flex: 0 0 29px; height: 29px; border-radius: 50%; color: #111; background: #1ed760; font-size: .68rem; font-weight: 800; }.logout-icon[_ngcontent-%COMP%] { color: #aaa; }.pair-card[_ngcontent-%COMP%] { width: min(100%, 480px); margin: auto; padding: 12px 0 26px; text-align: center; }.pair-illustration[_ngcontent-%COMP%] { position: relative; display: grid; place-items: center; width: 185px; height: 150px; margin: 0 auto 14px; }.echo-ring[_ngcontent-%COMP%] { position: absolute; border: 1px solid #1ed76044; border-radius: 50%; }.ring-a[_ngcontent-%COMP%] { width: 122px; height: 122px; }.ring-b[_ngcontent-%COMP%] { width: 159px; height: 159px; border-style: dashed; }.echo-device[_ngcontent-%COMP%] { position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; width: 88px; height: 88px; border: 1px solid #383d39; border-radius: 50%; background: #202420; }.echo-light[_ngcontent-%COMP%] { width: 48px; height: 48px; border: 1px solid #1ed760; border-radius: 50%; box-shadow: 0 0 20px #1ed76045; }.echo-line[_ngcontent-%COMP%] { position: absolute; bottom: 13px; width: 27px; height: 2px; border-radius: 2px; background: #1ed760; }.pair-orbit[_ngcontent-%COMP%] { position: absolute; top: 11px; right: 13px; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; color: #102619; background: #1ed760; transform: rotate(90deg); }.pair-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 12px 0; font-size: clamp(2.7rem, 7vw, 3.4rem); letter-spacing: -.06em; line-height: .98; }.pair-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   em[_ngcontent-%COMP%], .page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   em[_ngcontent-%COMP%], .home-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] { color: #1ed760; font-style: normal; }.pair-copy[_ngcontent-%COMP%] { width: min(100%, 330px); margin: 0 auto 25px; color: #a7a7a7; font-size: .88rem; line-height: 1.65; }.pair-start[_ngcontent-%COMP%] { min-width: 235px; }.pair-code-wrap[_ngcontent-%COMP%] { width: min(100%, 370px); margin: 0 auto; padding: 20px 22px 17px; border: 1px solid #353935; border-radius: 14px; background: #171917; text-align: left; }.pair-step[_ngcontent-%COMP%] { color: #a7a7a7; font-size: .61rem; font-weight: 750; letter-spacing: .12em; }.pair-code[_ngcontent-%COMP%] { margin: 3px 0 10px; color: #1ed760; font-size: 2.55rem; font-weight: 760; letter-spacing: .15em; }.pair-instructions[_ngcontent-%COMP%] { padding-left: 19px; color: #bbb; font-size: .76rem; line-height: 1.9; }.pair-instructions[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: white; }.pair-check[_ngcontent-%COMP%] { width: 100%; margin: 16px 0 6px; }.pair-check[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { margin-left: auto; }.text-button[_ngcontent-%COMP%] { width: 100%; padding: 8px; border: 0; color: #1ed760; background: transparent; font-size: .71rem; }.pair-expiry[_ngcontent-%COMP%], .pair-bottom[_ngcontent-%COMP%] { color: #777; text-align: center; font-size: .66rem; }.pair-bottom[_ngcontent-%COMP%] { margin: 0; letter-spacing: .08em; }.pair-bottom[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { padding: 0 7px; color: #1ed760; }.centered[_ngcontent-%COMP%] { justify-content: center; }\n\n\n.app-shell[_ngcontent-%COMP%] { min-height: 100dvh; color: #f7f7f7; background: #000; }.sidebar[_ngcontent-%COMP%] { position: fixed; z-index: 5; inset: 0 auto 0 0; display: flex; flex-direction: column; width: 242px; padding: 25px 12px 16px; background: #000; }.sidebar-brand[_ngcontent-%COMP%] { justify-content: flex-start; gap: 10px; margin: 0 0 31px 12px; color: #fff; font-size: .72rem; font-weight: 800; letter-spacing: .13em; }.sidebar-brand[_ngcontent-%COMP%]   .brand-mark[_ngcontent-%COMP%] { width: 31px; height: 31px; color: #1ed760; }.sidebar-label[_ngcontent-%COMP%] { margin: 0 0 12px 12px; color: #a7a7a7; font-size: .66rem; font-weight: 750; letter-spacing: .09em; }.main-nav[_ngcontent-%COMP%] { display: grid; gap: 5px; }.main-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 14px; min-height: 47px; padding: 0 12px; border: 0; border-radius: 6px; color: #b3b3b3; background: transparent; text-align: left; font-size: .82rem; font-weight: 650; transition: color .15s, background .15s; }.main-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, .main-nav[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] { color: #fff; }.main-nav[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] { background: #242424; }.nav-icon[_ngcontent-%COMP%] { display: grid; place-items: center; width: 21px; color: #b3b3b3; font-size: 1.25rem; line-height: 1; }.main-nav[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%] { color: #fff; }.queue-icon[_ngcontent-%COMP%] { font-size: 1.35rem; transform: rotate(90deg); }.search-icon[_ngcontent-%COMP%] { font-family: Arial, sans-serif; font-size: 1.55rem; }.nav-count[_ngcontent-%COMP%] { display: grid; place-items: center; min-width: 21px; height: 21px; margin-left: auto; padding: 0 5px; border-radius: 5px; color: #111; background: #1ed760; font-size: .63rem; font-variant-numeric: tabular-nums; }.sidebar-device[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 10px; margin: auto 2px 18px; padding: 12px 10px; border: 1px solid #2c302c; border-radius: 8px; background: #121512; }.device-orb[_ngcontent-%COMP%] { display: grid; place-items: center; width: 31px; height: 31px; border: 1px solid #333933; border-radius: 50%; background: #1b201b; }.device-orb[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { width: 9px; height: 9px; border: 1px solid #1ed760; border-radius: 50%; box-shadow: 0 0 0 3px #1ed76022; }.sidebar-device[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:nth-child(2) { display: grid; gap: 3px; }.device-title[_ngcontent-%COMP%] { color: #e4e4e4; font-size: .67rem; font-weight: 680; }.device-subtitle[_ngcontent-%COMP%] { color: #888; font-size: .59rem; }.sidebar-device[_ngcontent-%COMP%]   .online-dot[_ngcontent-%COMP%] { width: 5px; height: 5px; margin-left: auto; }.sidebar-bottom[_ngcontent-%COMP%] { padding-top: 14px; border-top: 1px solid #282828; }.sidebar-user[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 9px; }.sidebar-user[_ngcontent-%COMP%]   .avatar[_ngcontent-%COMP%] { width: 31px; height: 31px; }.user-details[_ngcontent-%COMP%] { display: grid; gap: 3px; min-width: 0; }.user-details[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] { overflow: hidden; max-width: 132px; color: #ddd; font-size: .64rem; font-weight: 650; text-overflow: ellipsis; white-space: nowrap; }.user-details[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #888; font-size: .58rem; }.more-button[_ngcontent-%COMP%] { margin-left: auto; border: 0; color: #aaa; background: transparent; font-size: 1.1rem; }.sidebar-version[_ngcontent-%COMP%] { margin: 17px 0 0 2px; color: #777; font-size: .54rem; letter-spacing: .12em; }.sidebar-version[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { padding: 0 5px; color: #1ed760; }\n.main-area[_ngcontent-%COMP%] { width: calc(100% - 242px); min-height: 100dvh; margin-left: 242px; padding-bottom: 35px; }.topbar[_ngcontent-%COMP%] { position: sticky; z-index: 4; top: 0; display: flex; align-items: center; justify-content: space-between; height: 66px; padding: 0 clamp(24px, 5vw, 64px); background: #090b0af2; backdrop-filter: blur(16px); }.breadcrumbs[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 10px; color: #777; font-size: .68rem; }.breadcrumbs[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: #eee; font-weight: 650; }.crumb-slash[_ngcontent-%COMP%] { color: #4b4b4b; }.top-actions[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 12px; }.connection-label[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 7px; color: #999; font-size: .65rem; }.connection-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { width: 5px; height: 5px; border-radius: 50%; background: #1ed760; box-shadow: 0 0 0 3px #1ed7601a; }.icon-button[_ngcontent-%COMP%] { display: grid; place-items: center; width: 34px; height: 34px; border: 0; border-radius: 50%; color: #d8d8d8; background: #232623; font-size: 1.2rem; }.icon-button[_ngcontent-%COMP%]:hover { color: #fff; background: #303530; }.small-search[_ngcontent-%COMP%] { min-height: 36px; padding: 0 14px; color: #111; background: #fff; font-size: .7rem; }.small-search[_ngcontent-%COMP%]:hover { transform: scale(1.03); }.small-search[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 1.05rem; }.content-wrap[_ngcontent-%COMP%] { width: min(100%, 1440px); min-height: calc(100vh - 66px); margin: 0 auto; padding: 30px clamp(24px, 5vw, 64px) 50px; }.page-heading[_ngcontent-%COMP%] { display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; margin-bottom: 26px; }.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 9px 0 8px; color: #fff; font-size: clamp(2.3rem, 4vw, 3.45rem); font-weight: 760; letter-spacing: -.055em; line-height: 1; }.page-heading[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-child    > p[_ngcontent-%COMP%]:last-child { margin: 0; color: #a7a7a7; font-size: .82rem; }.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] { color: #1ed760; font-weight: 750; }\n.home-hero[_ngcontent-%COMP%] { position: relative; display: flex; align-items: center; justify-content: space-between; min-height: 322px; overflow: hidden; padding: 37px 50px; border-radius: 12px; background: linear-gradient(110deg, #173823 0%, #17452a 44%, #101f15 100%); }.home-hero[_ngcontent-%COMP%]::after { position: absolute; inset: 0; background: linear-gradient(90deg, #0002, transparent 70%); content: ''; pointer-events: none; }.hero-copy[_ngcontent-%COMP%] { position: relative; z-index: 1; max-width: 520px; }.hero-copy[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] { color: #b8d8c0; }.home-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 13px 0; font-size: clamp(2.65rem, 5vw, 4.1rem); letter-spacing: -.07em; line-height: .98; }.hero-copy[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:not(.eyebrow) { max-width: 410px; margin: 0 0 23px; color: #d1ddd3; font-size: .88rem; line-height: 1.6; }.hero-button[_ngcontent-%COMP%] { color: #111; background: #fff; }.hero-button[_ngcontent-%COMP%]:hover { transform: scale(1.04); }.hero-button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 1.15rem; }.hero-art[_ngcontent-%COMP%] { position: absolute; inset: 0 1% 0 auto; display: grid; place-items: center; width: 40%; }.hero-disc[_ngcontent-%COMP%] { position: relative; z-index: 1; display: grid; place-items: center; width: min(24vw, 300px); aspect-ratio: 1; border: 1px solid #ffffff20; border-radius: 50%; color: #d1f0d8; background: repeating-radial-gradient(circle at center, #183d26 0 2px, #15351f 3px 6px, #1c482a 7px 9px); box-shadow: 0 25px 70px #0008; transform: rotate(-12deg); }.hero-disc[_ngcontent-%COMP%]::before { position: absolute; inset: 12%; border: 1px solid #ffffff20; border-radius: inherit; content: ''; }.hero-disc[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: grid; place-items: center; width: 29%; aspect-ratio: 1; border-radius: 50%; color: #0d2815; background: #1ed760; font-size: 1.1rem; font-weight: 800; letter-spacing: -.05em; }.hero-glow[_ngcontent-%COMP%] { position: absolute; width: 75%; aspect-ratio: 1; border-radius: 50%; background: #1ed76020; filter: blur(45px); }\n.home-shortcuts[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 18px 0 38px; }.home-shortcuts[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 12px; min-height: 63px; padding: 8px 12px; border: 0; border-radius: 7px; color: #eee; background: #181a18; text-align: left; font-size: .74rem; font-weight: 680; transition: background .16s; }.home-shortcuts[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%]:hover { background: #292c29; }.home-shortcuts[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%]:disabled { cursor: wait; opacity: .65; }.home-shortcuts[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%]    > b[_ngcontent-%COMP%] { margin-left: auto; color: #777; font-size: 1rem; }.shortcut-icon[_ngcontent-%COMP%] { display: grid; place-items: center; flex: 0 0 46px; height: 46px; border-radius: 4px; color: #111; font-size: 1.25rem; }.albums-icon[_ngcontent-%COMP%] { background: linear-gradient(140deg, #e89d73, #663845); }.artists-icon[_ngcontent-%COMP%] { border-radius: 50%; color: #fff; background: linear-gradient(140deg, #315c7b, #171f2d); }.random-group-icon[_ngcontent-%COMP%] { border-radius: 50%; color: #172216; background: linear-gradient(140deg, #c0dc8e, #55704c); }.queue-shortcut[_ngcontent-%COMP%] { color: #e7f4dd; background: linear-gradient(140deg, #466037, #1d2717); }.home-shortcuts[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: block; margin-top: 4px; color: #999; font-size: .59rem; font-weight: 450; }\n.home-section-head[_ngcontent-%COMP%] { display: flex; align-items: flex-end; justify-content: space-between; margin: 0 0 13px; }.home-section-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 3px 0 0; color: #fff; font-size: 1.22rem; letter-spacing: -.025em; }.home-section-head[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] { padding: 5px 0; border: 0; color: #aaa; background: transparent; font-size: .67rem; font-weight: 700; }.home-section-head[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%]:hover { color: #fff; text-decoration: underline; }.home-section-head[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { margin-left: 5px; color: #1ed760; }.artist-home-head[_ngcontent-%COMP%] { margin-top: 39px; }\n.album-grid[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; }.home-albums[_ngcontent-%COMP%] { grid-template-columns: repeat(6, minmax(0, 1fr)); }.album-card[_ngcontent-%COMP%] { position: relative; display: flex; flex-direction: column; min-width: 0; gap: 7px; padding: 12px; border-radius: 8px; background: #121412; transition: background .18s; }.album-card[_ngcontent-%COMP%]:hover { background: #1e211e; }.album-cover[_ngcontent-%COMP%] { position: relative; display: grid; place-items: center; width: 100%; aspect-ratio: 1; overflow: hidden; border-radius: 5px; color: #ffffffe0; box-shadow: 0 8px 20px #0005; }.album-cover[_ngcontent-%COMP%]::before, .artist-avatar[_ngcontent-%COMP%]::before { position: absolute; inset: 10%; border: 1px solid #ffffff26; border-radius: inherit; content: ''; }.album-cover[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { font-family: Georgia, serif; font-size: clamp(2rem, 4vw, 3.8rem); font-weight: 700; text-shadow: 0 2px 15px #0005; }.album-card[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] { overflow: hidden; color: #f5f5f5; font-size: .76rem; font-weight: 680; text-overflow: ellipsis; white-space: nowrap; }.album-card[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%], .album-card[_ngcontent-%COMP%]    > small[_ngcontent-%COMP%] { overflow: hidden; color: #a7a7a7; font-size: .65rem; text-overflow: ellipsis; white-space: nowrap; }.album-card[_ngcontent-%COMP%]    > small[_ngcontent-%COMP%] { color: #777; }.mint[_ngcontent-%COMP%] { background: linear-gradient(135deg, #95a983, #405a43 55%, #253b2c); }.peach[_ngcontent-%COMP%] { background: linear-gradient(135deg, #bc8069, #704341 55%, #382b36); }.lilac[_ngcontent-%COMP%] { background: linear-gradient(135deg, #9883ae, #5a4b6d 55%, #262c3e); }.blue[_ngcontent-%COMP%] { background: linear-gradient(135deg, #64969a, #315c65 55%, #1f3140); }.yellow[_ngcontent-%COMP%] { background: linear-gradient(135deg, #c3ae5d, #76693d 55%, #3c322a); }\n.play-fab[_ngcontent-%COMP%] { position: absolute; right: 10px; bottom: 10px; display: grid; place-items: center; width: 42px; height: 42px; border: 0; border-radius: 50%; color: #111; background: #1ed760; box-shadow: 0 5px 15px #0007; font-size: .9rem; opacity: 0; transform: translateY(5px); transition: opacity .17s, transform .17s; }.album-card[_ngcontent-%COMP%]:hover   .play-fab[_ngcontent-%COMP%], .artist-card[_ngcontent-%COMP%]:hover   .play-fab[_ngcontent-%COMP%], .album-cover[_ngcontent-%COMP%]:hover   .play-fab[_ngcontent-%COMP%], .artist-avatar[_ngcontent-%COMP%]:hover    + .artist-name[_ngcontent-%COMP%]    + .artist-meta[_ngcontent-%COMP%]    + .play-fab[_ngcontent-%COMP%] { opacity: 1; transform: translateY(0); }.play-fab[_ngcontent-%COMP%]:hover { background: #42e477; transform: scale(1.06); }.artist-grid[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; }.home-artists[_ngcontent-%COMP%] { grid-template-columns: repeat(5, minmax(0, 1fr)); }.artist-card[_ngcontent-%COMP%] { position: relative; display: flex; align-items: center; flex-direction: column; min-width: 0; gap: 7px; padding: 16px 12px; border-radius: 8px; background: #121412; text-align: center; transition: background .18s; }.artist-card[_ngcontent-%COMP%]:hover { background: #1e211e; }.artist-avatar[_ngcontent-%COMP%] { position: relative; display: grid; place-items: center; width: min(100%, 138px); aspect-ratio: 1; overflow: hidden; border: 0; border-radius: 50%; color: #fff; background: linear-gradient(135deg, #47636b, #1f302f); box-shadow: 0 8px 20px #0006; font-size: 3rem; font-weight: 760; }.artist-avatar.peach[_ngcontent-%COMP%] { background: linear-gradient(135deg, #a66255, #402b30); }.artist-avatar.lilac[_ngcontent-%COMP%] { background: linear-gradient(135deg, #746187, #2f2940); }.artist-avatar.blue[_ngcontent-%COMP%] { background: linear-gradient(135deg, #44818b, #223d51); }.artist-avatar.yellow[_ngcontent-%COMP%] { background: linear-gradient(135deg, #9d8b45, #453f2e); }.artist-name[_ngcontent-%COMP%] { overflow: hidden; max-width: 100%; padding: 0; border: 0; color: #f5f5f5; background: transparent; font-size: .76rem; font-weight: 680; text-overflow: ellipsis; white-space: nowrap; }.artist-name[_ngcontent-%COMP%]:hover { text-decoration: underline; }.artist-meta[_ngcontent-%COMP%] { color: #9a9a9a; font-size: .64rem; }.artist-card[_ngcontent-%COMP%]   .play-fab[_ngcontent-%COMP%] { right: 16px; bottom: 43px; }\n.catalog-search[_ngcontent-%COMP%], .search-box[_ngcontent-%COMP%] { display: flex; align-items: center; height: 48px; padding: 0 15px; border: 1px solid #393d39; border-radius: 7px; background: #1b1f1b; transition: border .18s, box-shadow .18s; }.catalog-search[_ngcontent-%COMP%] { max-width: 440px; margin: -6px 0 23px; }.catalog-search[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%], .search-glyph[_ngcontent-%COMP%] { margin-right: 11px; color: #a7a7a7; font-family: Arial, sans-serif; font-size: 1.35rem; }.catalog-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { flex: 1; min-width: 0; border: 0; outline: none; color: #fff; background: transparent; font-size: .82rem; }.catalog-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder, .search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder { color: #8b8b8b; }.catalog-view[_ngcontent-%COMP%]   .artist-grid[_ngcontent-%COMP%], .catalog-view[_ngcontent-%COMP%]   .album-grid[_ngcontent-%COMP%] { margin-top: 3px; }.catalog-view[_ngcontent-%COMP%]   .album-card[_ngcontent-%COMP%] { background: #151715; }.catalog-view[_ngcontent-%COMP%]   .album-card[_ngcontent-%COMP%]:hover { background: #222522; }.catalog-view[_ngcontent-%COMP%]   .artist-card[_ngcontent-%COMP%] { background: #151715; }.catalog-view[_ngcontent-%COMP%]   .artist-card[_ngcontent-%COMP%]:hover { background: #222522; }\n.search-heading[_ngcontent-%COMP%] { margin-bottom: 24px; }.search-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { max-width: 680px; }.heading-ornament[_ngcontent-%COMP%] { position: relative; display: grid; place-items: center; flex: 0 0 80px; width: 80px; height: 80px; margin: 0 4% 8px 0; border: 1px solid #ffffff1b; border-radius: 50%; color: #1ed760; background: #163521; }.heading-ornament[_ngcontent-%COMP%]::before, .heading-ornament[_ngcontent-%COMP%]::after { position: absolute; border: 1px solid #ffffff12; border-radius: 50%; content: ''; }.heading-ornament[_ngcontent-%COMP%]::before { inset: -8px; }.heading-ornament[_ngcontent-%COMP%]::after { inset: 11px; }.heading-ornament[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { z-index: 1; font-size: 1.5rem; }.heading-ornament[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .heading-ornament[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: #1ed760; }.heading-ornament[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { top: -9px; left: 27px; }.heading-ornament[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] { right: -8px; bottom: 25px; }.search-box[_ngcontent-%COMP%] { height: 54px; border-color: #4a4e4a; border-radius: 8px; background: #222522; }.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { font-size: .9rem; }.search-box[_ngcontent-%COMP%]   kbd[_ngcontent-%COMP%] { padding: 4px 6px; border: 1px solid #424642; border-radius: 4px; color: #999; background: #171917; font: inherit; font-size: .6rem; }.filter-row[_ngcontent-%COMP%] { display: flex; gap: 6px; overflow-x: auto; margin: 12px 0 24px; scrollbar-width: none; }.filter-row[_ngcontent-%COMP%]::-webkit-scrollbar { display: none; }.filter-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { padding: 7px 12px; border: 1px solid transparent; border-radius: 999px; color: #d0d0d0; background: #282b28; font-size: .69rem; white-space: nowrap; }.filter-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover { background: #393d39; }.filter-row[_ngcontent-%COMP%]   button.selected[_ngcontent-%COMP%] { color: #111; background: #fff; font-weight: 680; }.search-empty[_ngcontent-%COMP%] { display: flex; align-items: center; flex-direction: column; min-height: 280px; padding-top: 54px; text-align: center; }.search-empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 11px 0 8px; color: #eee; font-size: 1.45rem; font-weight: 700; }.search-empty[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] { margin: 0; color: #aaa; font-size: .78rem; line-height: 1.7; }.search-prompt-art[_ngcontent-%COMP%] { display: grid; place-items: center; width: 80px; height: 80px; border: 1px solid #34513a; border-radius: 50%; color: #1ed760; background: #15231a; }.search-prompt-art[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 2.2rem; }.suggestion-chips[_ngcontent-%COMP%] { display: flex; gap: 7px; margin-top: 20px; }.suggestion-chips[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { padding: 7px 11px; border: 1px solid #414541; border-radius: 20px; color: #ccc; background: #222522; font-size: .65rem; }.result-heading[_ngcontent-%COMP%] { display: flex; align-items: flex-end; justify-content: space-between; margin: 28px 0 12px; }.result-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 5px 0 0; color: #eee; font-size: .95rem; font-weight: 650; }.add-all[_ngcontent-%COMP%] { min-height: 36px; padding: 0 13px; border: 1px solid #464a46; color: #eee; background: #202320; font-size: .67rem; }.add-all[_ngcontent-%COMP%]:hover { border-color: #fff; }.add-all[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color: #1ed760; font-size: 1rem; }\n.result-list[_ngcontent-%COMP%] { border-top: 1px solid #282b28; }.result-row[_ngcontent-%COMP%] { display: grid; grid-template-columns: 25px 42px minmax(130px, 1.5fr) minmax(80px, 1fr) 42px 36px; align-items: center; gap: 12px; min-height: 64px; border-bottom: 1px solid #262926; transition: background .15s; }.result-row[_ngcontent-%COMP%]:hover, .queue-row[_ngcontent-%COMP%]:hover, .entity-row[_ngcontent-%COMP%]:hover { background: #1b1e1b; }.result-number[_ngcontent-%COMP%], .queue-number[_ngcontent-%COMP%] { color: #919791; font-size: .64rem; font-variant-numeric: tabular-nums; text-align: center; }.cover-art[_ngcontent-%COMP%] { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 5px; color: #fff; }.cover-art[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-family: Georgia, serif; font-size: 1.1rem; opacity: .8; }.track-info[_ngcontent-%COMP%] { display: grid; gap: 5px; min-width: 0; }.track-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { overflow: hidden; color: #f1f1f1; font-size: .75rem; font-weight: 650; text-overflow: ellipsis; white-space: nowrap; }.track-info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .track-album[_ngcontent-%COMP%] { overflow: hidden; color: #a7a7a7; font-size: .66rem; text-overflow: ellipsis; white-space: nowrap; }.track-duration[_ngcontent-%COMP%] { color: #a7a7a7; font-size: .65rem; font-variant-numeric: tabular-nums; }.add-track[_ngcontent-%COMP%] { display: grid; place-items: center; width: 31px; height: 31px; border: 0; border-radius: 50%; color: #111; background: #1ed760; font-size: .7rem; opacity: 0; transition: opacity .16s, transform .16s; }.result-row[_ngcontent-%COMP%]:hover   .add-track[_ngcontent-%COMP%] { opacity: 1; }.add-track[_ngcontent-%COMP%]:hover { transform: scale(1.06); }.load-more[_ngcontent-%COMP%] { display: block; margin: 20px auto 0; padding: 9px 15px; border: 1px solid #414541; border-radius: 999px; color: #ddd; background: #222522; font-size: .7rem; }.load-more[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { margin-left: 7px; color: #1ed760; }.entity-row[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 13px; min-height: 64px; padding: 0 12px; border-bottom: 1px solid #282b28; }.entity-glyph[_ngcontent-%COMP%] { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 5px; color: #d8f7df; background: #284430; font-size: 1.05rem; }.entity-row[_ngcontent-%COMP%]   .track-info[_ngcontent-%COMP%] { flex: 1; }.entity-action[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 9px; padding: 8px 11px; border: 1px solid #494d49; border-radius: 999px; color: #eee; background: transparent; font-size: .65rem; }.entity-action[_ngcontent-%COMP%]:hover { border-color: #fff; }.entity-action[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color: #1ed760; }\n.queue-heading-actions[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 9px; }.add-music[_ngcontent-%COMP%] { min-height: 38px; padding: 0 14px; color: #111; background: #1ed760; font-size: .71rem; }.add-music[_ngcontent-%COMP%]:hover { background: #3be477; }.add-music[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 1.05rem; }.more-queue[_ngcontent-%COMP%] { font-size: 1rem; }.queue-loading[_ngcontent-%COMP%], .search-loading[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: center; gap: 12px; min-height: 250px; color: #a7a7a7; font-size: .78rem; }.dark-spinner[_ngcontent-%COMP%] { color: #1ed760; }.queue-empty[_ngcontent-%COMP%] { display: flex; align-items: center; flex-direction: column; margin: 58px auto 46px; text-align: center; }.empty-record[_ngcontent-%COMP%] { display: grid; place-items: center; width: 145px; aspect-ratio: 1; margin-bottom: 25px; border-radius: 50%; background: repeating-radial-gradient(circle, #292d29 0 2px, #171a17 3px 6px, #272c27 7px 9px); box-shadow: 0 12px 32px #0008; }.empty-record[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { display: grid; place-items: center; width: 43px; height: 43px; border: 5px solid #1c211c; border-radius: 50%; color: #102619; background: #1ed760; }.queue-empty[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] { color: #1ed760; }.queue-empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 11px 0 8px; color: #fff; font-size: 1.7rem; letter-spacing: -.03em; }.queue-empty[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:not(.eyebrow) { margin: 0; color: #a7a7a7; font-size: .78rem; line-height: 1.7; }.queue-empty[_ngcontent-%COMP%]   .button[_ngcontent-%COMP%] { margin-top: 22px; }.now-playing[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 15px; margin: 25px 0 29px; padding: 14px 16px; border: 1px solid #2c3c2e; border-radius: 8px; background: linear-gradient(105deg, #1a2b1d, #151815); }.playing-cover[_ngcontent-%COMP%] { position: relative; display: grid; place-items: center; flex: 0 0 54px; height: 54px; overflow: hidden; border-radius: 5px; color: #fff; }.playing-cover[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { font-family: Georgia, serif; font-size: 1.4rem; }.playing-bars[_ngcontent-%COMP%] { position: absolute; right: 6px; bottom: 6px; display: flex; align-items: center; gap: 2px; height: 12px; }.playing-bars[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { width: 2px; height: 35%; border-radius: 2px; background: currentColor; animation: _ngcontent-%COMP%_equalize .8s ease-in-out infinite alternate; }.playing-bars[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2) { height: 90%; animation-delay: -.3s; }.playing-bars[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3) { height: 55%; animation-delay: -.55s; }.playing-bars[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(4) { height: 75%; animation-delay: -.1s; }@keyframes _ngcontent-%COMP%_equalize { to { height: 28%; } }.playing-info[_ngcontent-%COMP%] { display: grid; gap: 5px; min-width: 0; }.playing-info[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 7px; color: #1ed760; font-size: .56rem; }.sound-dot[_ngcontent-%COMP%] { width: 5px; height: 5px; border-radius: 50%; background: #1ed760; }.playing-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { overflow: hidden; color: #fff; font-size: .85rem; text-overflow: ellipsis; white-space: nowrap; }.playing-info[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:last-child { overflow: hidden; color: #a7a7a7; font-size: .69rem; text-overflow: ellipsis; white-space: nowrap; }.playing-info[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:last-child   b[_ngcontent-%COMP%] { padding: 0 4px; color: #777; font-weight: 400; }.now-playing-duration[_ngcontent-%COMP%] { margin-left: auto; color: #a7a7a7; font-size: .67rem; font-variant-numeric: tabular-nums; }.queue-section-head[_ngcontent-%COMP%] { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 11px; }.queue-section-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 5px 0 0; color: #e5e5e5; font-size: .9rem; font-weight: 650; }.clear-button[_ngcontent-%COMP%] { padding: 5px 0; border: 0; color: #aaa; background: transparent; font-size: .68rem; }.clear-button[_ngcontent-%COMP%]:hover { color: #fff; }.queue-list[_ngcontent-%COMP%] { border-top: 1px solid #292c29; }.queue-row[_ngcontent-%COMP%] { display: grid; grid-template-columns: 22px 24px 42px minmax(130px, 1.45fr) minmax(90px, 1fr) 42px 92px; align-items: center; gap: 12px; min-height: 66px; border-bottom: 1px solid #292c29; cursor: grab; transition: background .15s; }.queue-row[_ngcontent-%COMP%]:active { cursor: grabbing; }.drag-handle[_ngcontent-%COMP%] { color: #777; font-size: 1rem; text-align: center; touch-action: none; }.row-actions[_ngcontent-%COMP%] { display: flex; justify-content: flex-end; gap: 1px; opacity: .75; }.row-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { display: grid; place-items: center; width: 26px; height: 28px; padding: 0; border: 0; border-radius: 5px; color: #aaa; background: transparent; font-size: .88rem; }.row-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) { color: #fff; background: #333733; }.row-actions[_ngcontent-%COMP%]   .remove-track[_ngcontent-%COMP%] { margin-left: 3px; font-size: 1.2rem; }.row-actions[_ngcontent-%COMP%]   .remove-track[_ngcontent-%COMP%]:hover:not(:disabled) { color: #ff938d; }.queue-tail-empty[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 12px; padding: 15px 12px; border-bottom: 1px solid #292c29; }.queue-tail-empty[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { display: grid; place-items: center; width: 33px; height: 33px; border-radius: 7px; color: #1ed760; background: #1c2b1f; }.queue-tail-empty[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: #ddd; font-size: .7rem; }.queue-tail-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 4px 0 0; color: #999; font-size: .63rem; }.queue-tail-empty[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 8px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 999px; color: #111; background: #1ed760; font-size: .65rem; }.queue-hint[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 9px; margin: 16px 0 0; color: #8e8e8e; font-size: .62rem; }.queue-hint[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { color: #1ed760; font-size: 1rem; }.queue-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { width: 3px; height: 3px; border-radius: 50%; background: #666; }.queue-footer[_ngcontent-%COMP%] { display: flex; justify-content: space-between; align-items: center; margin-top: 50px; padding-top: 14px; border-top: 1px solid #292c29; color: #777; font-size: .53rem; letter-spacing: .1em; }.queue-footer[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { padding: 0 5px; color: #1ed760; font-style: normal; }.queue-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { border: 0; color: #999; background: transparent; font-size: .6rem; letter-spacing: 0; }.queue-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { margin-left: 5px; color: #1ed760; font-size: .9rem; }.global-error[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 10px; margin: 0 0 20px; padding: 11px 13px; border: 1px solid #5c3735; border-radius: 8px; color: #ffaaa2; background: #2b1817; font-size: .74rem; }.global-error[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:first-child { display: grid; place-items: center; flex: 0 0 17px; height: 17px; border-radius: 50%; color: #111; background: #ff8178; font-size: .65rem; font-weight: 800; }.global-error[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { margin-left: auto; border: 0; color: #ffaaa2; background: transparent; font-size: 1.1rem; }.toast[_ngcontent-%COMP%] { position: fixed; z-index: 10; top: 78px; right: 24px; display: flex; align-items: center; gap: 9px; max-width: min(440px, calc(100vw - 32px)); padding: 12px 16px; border: 1px solid #2e6e40; border-radius: 8px; color: #d5ffe0; background: #15351f; box-shadow: 0 12px 30px #0008; font-size: .74rem; }.toast[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; color: #111; background: #1ed760; font-size: .65rem; }.mobile-nav[_ngcontent-%COMP%] { display: none; }\n\n@media (max-width: 1080px) { .sidebar[_ngcontent-%COMP%] { width: 210px; }.main-area[_ngcontent-%COMP%] { width: calc(100% - 210px); margin-left: 210px; }.home-albums[_ngcontent-%COMP%] { grid-template-columns: repeat(4, minmax(0, 1fr)); }.home-artists[_ngcontent-%COMP%] { grid-template-columns: repeat(4, minmax(0, 1fr)); }.content-wrap[_ngcontent-%COMP%] { padding-right: 28px; padding-left: 28px; }.topbar[_ngcontent-%COMP%] { padding-right: 28px; padding-left: 28px; }.queue-row[_ngcontent-%COMP%] { grid-template-columns: 18px 18px 38px minmax(100px, 1.5fr) minmax(60px, 1fr) 35px 84px; gap: 8px; }.cover-art[_ngcontent-%COMP%] { width: 38px; height: 38px; } }\n@media (max-width: 760px) { .login-screen[_ngcontent-%COMP%] { display: block; background: #090b0a; }.login-art[_ngcontent-%COMP%] { display: none; }.login-side[_ngcontent-%COMP%] { min-height: 100dvh; padding: 75px 24px; }.login-mobile-brand[_ngcontent-%COMP%] { position: absolute; top: 24px; left: 24px; display: flex; align-items: center; gap: 8px; color: #fff; font-size: .62rem; font-weight: 800; letter-spacing: .13em; }.login-mobile-brand[_ngcontent-%COMP%]   .brand-mark[_ngcontent-%COMP%] { color: #1ed760; }.login-form[_ngcontent-%COMP%] { width: min(100%, 390px); }.login-bottom[_ngcontent-%COMP%] { right: 24px; bottom: 19px; left: 24px; font-size: .5rem; }.setup-card[_ngcontent-%COMP%] { padding: 32px 26px; }.pair-screen[_ngcontent-%COMP%] { padding: 19px 18px 16px; }.pair-topbar[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%] { font-size: .61rem; }.account-pill[_ngcontent-%COMP%] { gap: 7px; padding-right: 8px; }.account-pill[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(2) { overflow: hidden; max-width: 120px; text-overflow: ellipsis; white-space: nowrap; }.pair-card[_ngcontent-%COMP%] { padding: 0 0 18px; }.pair-illustration[_ngcontent-%COMP%] { transform: scale(.87); margin-top: -5px; margin-bottom: 1px; }.pair-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: 2.8rem; }.app-shell[_ngcontent-%COMP%] { padding-bottom: calc(67px + env(safe-area-inset-bottom)); }.sidebar[_ngcontent-%COMP%] { display: none; }.main-area[_ngcontent-%COMP%] { width: 100%; min-height: calc(100dvh - 67px); margin: 0; }.topbar[_ngcontent-%COMP%] { height: 55px; padding: 0 17px; }.breadcrumbs[_ngcontent-%COMP%] { font-size: .64rem; }.top-actions[_ngcontent-%COMP%] { gap: 7px; }.connection-label[_ngcontent-%COMP%] { display: none; }.refresh-button[_ngcontent-%COMP%] { width: 31px; height: 31px; }.small-search[_ngcontent-%COMP%] { min-height: 33px; padding: 0 11px; font-size: .63rem; }.content-wrap[_ngcontent-%COMP%] { min-height: calc(100dvh - 122px); padding: 22px 17px 31px; }.page-heading[_ngcontent-%COMP%] { align-items: flex-end; margin-bottom: 22px; }.page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: clamp(2.3rem, 10vw, 3rem); }.page-heading[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-child    > p[_ngcontent-%COMP%]:last-child { max-width: 280px; font-size: .71rem; line-height: 1.5; }.home-hero[_ngcontent-%COMP%] { min-height: 300px; padding: 27px 24px; }.home-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: clamp(2.5rem, 11vw, 3.3rem); }.hero-copy[_ngcontent-%COMP%] { max-width: 78%; }.hero-copy[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:not(.eyebrow) { font-size: .75rem; }.hero-art[_ngcontent-%COMP%] { right: -12%; width: 48%; opacity: .57; }.hero-disc[_ngcontent-%COMP%] { width: min(42vw, 210px); }.hero-disc[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: .8rem; }.home-shortcuts[_ngcontent-%COMP%] { grid-template-columns: 1fr; gap: 7px; margin-bottom: 30px; }.home-shortcuts[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] { min-height: 55px; }.shortcut-icon[_ngcontent-%COMP%] { flex-basis: 40px; height: 40px; }.home-section-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1.05rem; }.home-section-head[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] { font-size: .62rem; }.home-albums[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }.home-albums[_ngcontent-%COMP%]   .album-card[_ngcontent-%COMP%]:nth-child(n+5) { display: none; }.album-card[_ngcontent-%COMP%] { padding: 9px; }.album-card[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] { font-size: .7rem; }.album-card[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { font-size: .61rem; }.artist-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }.home-artists[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }.home-artists[_ngcontent-%COMP%]   .artist-card[_ngcontent-%COMP%]:nth-child(n+5) { display: none; }.artist-avatar[_ngcontent-%COMP%] { width: min(100%, 112px); font-size: 2.4rem; }.artist-card[_ngcontent-%COMP%] { padding: 12px 8px; }.artist-card[_ngcontent-%COMP%]   .play-fab[_ngcontent-%COMP%] { right: 10px; bottom: 40px; }.play-fab[_ngcontent-%COMP%] { width: 38px; height: 38px; opacity: 1; transform: none; }.catalog-search[_ngcontent-%COMP%] { margin-top: -4px; }.catalog-view[_ngcontent-%COMP%]   .album-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }.catalog-view[_ngcontent-%COMP%]   .artist-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); }.heading-ornament[_ngcontent-%COMP%] { display: none; }.search-heading[_ngcontent-%COMP%] { margin-bottom: 20px; }.search-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: 2.45rem; }.search-box[_ngcontent-%COMP%] { height: 48px; padding: 0 11px; }.search-box[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { font-size: .77rem; }.search-box[_ngcontent-%COMP%]   kbd[_ngcontent-%COMP%] { display: none; }.filter-row[_ngcontent-%COMP%] { margin: 11px 0 20px; }.filter-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { padding: 7px 10px; font-size: .64rem; }.result-heading[_ngcontent-%COMP%] { align-items: flex-end; gap: 8px; }.result-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: .82rem; }.add-all[_ngcontent-%COMP%] { min-height: 33px; padding: 0 9px; font-size: .59rem; }.result-row[_ngcontent-%COMP%] { grid-template-columns: 38px minmax(100px, 1fr) 34px; gap: 9px; min-height: 62px; }.result-number[_ngcontent-%COMP%], .result-row[_ngcontent-%COMP%]   .track-album[_ngcontent-%COMP%], .result-row[_ngcontent-%COMP%]   .track-duration[_ngcontent-%COMP%] { display: none; }.add-track[_ngcontent-%COMP%] { opacity: 1; }.entity-row[_ngcontent-%COMP%] { gap: 9px; padding: 0 7px; }.entity-action[_ngcontent-%COMP%] { padding: 7px 9px; font-size: .59rem; }.queue-heading[_ngcontent-%COMP%] { align-items: flex-end; }.queue-heading-actions[_ngcontent-%COMP%] { gap: 6px; }.add-music[_ngcontent-%COMP%] { width: 38px; height: 38px; min-height: 38px; padding: 0; font-size: 0; }.add-music[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 1.2rem; }.more-queue[_ngcontent-%COMP%] { width: 34px; height: 34px; }.queue-empty[_ngcontent-%COMP%] { margin: 48px auto 40px; }.queue-empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1.45rem; }.queue-empty[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:not(.eyebrow) { max-width: 290px; font-size: .72rem; }.now-playing[_ngcontent-%COMP%] { gap: 11px; margin: 22px 0; padding: 10px; }.playing-cover[_ngcontent-%COMP%] { flex-basis: 46px; height: 46px; }.playing-info[_ngcontent-%COMP%] { flex: 1; }.playing-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: .77rem; }.now-playing-duration[_ngcontent-%COMP%] { font-size: .61rem; }.queue-section-head[_ngcontent-%COMP%] { margin-bottom: 7px; }.queue-section-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: .82rem; }.queue-row[_ngcontent-%COMP%] { grid-template-columns: 16px 37px minmax(100px, 1fr) 72px; gap: 8px; min-height: 63px; }.queue-number[_ngcontent-%COMP%], .queue-row[_ngcontent-%COMP%]   .track-album[_ngcontent-%COMP%], .queue-row[_ngcontent-%COMP%]   .track-duration[_ngcontent-%COMP%] { display: none; }.cover-art[_ngcontent-%COMP%] { width: 37px; height: 37px; }.row-actions[_ngcontent-%COMP%] { opacity: 1; }.row-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { width: 23px; }.row-actions[_ngcontent-%COMP%]   .remove-track[_ngcontent-%COMP%] { width: 29px; margin: 0; }.queue-hint[_ngcontent-%COMP%] { align-items: flex-start; gap: 6px; font-size: .57rem; line-height: 1.5; }.queue-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { display: none; }.queue-tail-empty[_ngcontent-%COMP%] { align-items: flex-start; }.queue-tail-empty[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { font-size: 0; }.queue-tail-empty[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 1rem; }.queue-footer[_ngcontent-%COMP%] { margin-top: 38px; font-size: .47rem; }.queue-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { font-size: .54rem; }.mobile-nav[_ngcontent-%COMP%] { position: fixed; z-index: 7; right: 0; bottom: 0; left: 0; display: flex; justify-content: space-around; height: calc(64px + env(safe-area-inset-bottom)); padding: 5px 8px env(safe-area-inset-bottom); border-top: 1px solid #282b28; background: #111311f2; backdrop-filter: blur(16px); }.mobile-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { display: flex; align-items: center; flex-direction: column; justify-content: center; gap: 3px; min-width: 64px; padding: 3px 8px; border: 0; color: #999; background: transparent; font-size: .57rem; }.mobile-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 1.15rem; }.mobile-nav[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] { color: #1ed760; }.toast[_ngcontent-%COMP%] { top: 62px; right: 12px; left: 12px; max-width: none; font-size: .67rem; } }\n@media (prefers-reduced-motion: reduce) { *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; } }\n.sync-library-button[_ngcontent-%COMP%] { min-height: 36px; padding: 0 12px; gap: 6px; color: #d8d8d8; background: #232623; font-size: .67rem; }\n.sync-library-button[_ngcontent-%COMP%]:hover { background: #303530; }\n.sync-library-button[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:first-child { color: #1ed760; font-size: 1.05rem; }\n.sync-library-button.syncing[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:first-child { animation: _ngcontent-%COMP%_spin .7s linear infinite; }\n@media (max-width: 760px) { .sync-library-button[_ngcontent-%COMP%] { width: 31px; height: 31px; min-height: 31px; padding: 0; gap: 0; }.sync-library-label[_ngcontent-%COMP%] { display: none; } }\n.album-cover[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%], .artist-avatar[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%], .cover-art[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%], .playing-cover[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%], .entity-glyph[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] { display: block; width: 100%; height: 100%; object-fit: cover; }\n\n\n.catalog-intro[_ngcontent-%COMP%] { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 190px; margin: 0 0 24px; padding: 30px 34px; overflow: hidden; border: 1px solid #304136; border-radius: 14px; background: radial-gradient(ellipse at 88% 15%, #31553c99, transparent 38%), linear-gradient(115deg, #1b2920, #111512 72%); }\n.catalog-intro[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], .spotlight-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 7px 0 9px; color: #fff; font-size: clamp(2.5rem, 5vw, 4rem); line-height: 1; letter-spacing: -.06em; }\n.catalog-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:last-child { max-width: 540px; margin: 0; color: #b8c0b9; font-size: .82rem; line-height: 1.65; }\n.catalog-count[_ngcontent-%COMP%] { position: relative; z-index: 1; display: grid; justify-items: end; gap: 4px; color: #97a59a; font-size: .57rem; font-weight: 750; letter-spacing: .12em; }\n.catalog-count[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: #e9f7ec; font-size: 3.6rem; line-height: 1; letter-spacing: -.07em; }\n.artist-catalog-intro[_ngcontent-%COMP%] { background: radial-gradient(ellipse at 88% 15%, #345c69aa, transparent 38%), linear-gradient(115deg, #1b2829, #111512 72%); border-color: #304346; }\n.album-catalog-intro[_ngcontent-%COMP%] { background: radial-gradient(ellipse at 88% 15%, #66553399, transparent 38%), linear-gradient(115deg, #292319, #111512 72%); border-color: #48402d; }\n.artist-spotlight[_ngcontent-%COMP%] { position: relative; display: grid; grid-template-columns: 178px minmax(0, 1fr); align-items: center; gap: 28px; min-height: 260px; margin: 0 0 24px; padding: 28px 34px; overflow: hidden; border: 1px solid #34483a; border-radius: 14px; background: radial-gradient(ellipse at 85% 15%, #356b4590, transparent 42%), linear-gradient(115deg, #1a2a1d, #111512 75%); }\n.spotlight-art[_ngcontent-%COMP%] { position: relative; display: grid; place-items: center; width: 178px; aspect-ratio: 1; overflow: hidden; border-radius: 10px; color: #fff; box-shadow: 0 18px 38px #0008; font-size: 4rem; font-weight: 800; }\n.spotlight-art[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\n.spotlight-copy[_ngcontent-%COMP%] { position: relative; z-index: 1; min-width: 0; }\n.spotlight-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { overflow-wrap: anywhere; }\n.spotlight-copy[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:not(.eyebrow) { margin: 0; color: #b8c0b9; font-size: .76rem; }\n.spotlight-actions[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 20px; }\n.spotlight-actions[_ngcontent-%COMP%]   .button[_ngcontent-%COMP%] { min-height: 39px; font-size: .67rem; }\n.spotlight-orbit[_ngcontent-%COMP%] { position: absolute; right: 5%; bottom: -90px; color: #d6ffe20a; font-size: 23rem; line-height: 1; transform: rotate(-18deg); }\n.catalog-view[_ngcontent-%COMP%]   .artist-card[_ngcontent-%COMP%], .catalog-view[_ngcontent-%COMP%]   .album-card[_ngcontent-%COMP%] { border: 1px solid #272e29; background: linear-gradient(150deg, #1a1e1a, #111311 82%); box-shadow: 0 8px 24px #0002; }\n.catalog-view[_ngcontent-%COMP%]   .artist-card[_ngcontent-%COMP%] { gap: 10px; padding: 18px 14px 14px; }\n.catalog-view[_ngcontent-%COMP%]   .artist-card[_ngcontent-%COMP%]:hover, .catalog-view[_ngcontent-%COMP%]   .album-card[_ngcontent-%COMP%]:hover { border-color: #43564a; background: linear-gradient(150deg, #222a23, #141714 82%); transform: translateY(-3px); }\n.catalog-view[_ngcontent-%COMP%]   .artist-avatar[_ngcontent-%COMP%] { width: min(100%, 150px); box-shadow: 0 12px 30px #0008; }\n.catalog-view[_ngcontent-%COMP%]   .artist-name[_ngcontent-%COMP%] { max-width: 100%; font-size: .85rem; }\n.catalog-view[_ngcontent-%COMP%]   .artist-meta[_ngcontent-%COMP%] { min-height: 1em; }\n.catalog-view[_ngcontent-%COMP%]   .album-card[_ngcontent-%COMP%] { gap: 9px; padding: 13px; }\n.catalog-view[_ngcontent-%COMP%]   .album-cover[_ngcontent-%COMP%] { border-radius: 8px; }\n.catalog-view[_ngcontent-%COMP%]   .album-card[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] { font-size: .82rem; }\n.catalog-view[_ngcontent-%COMP%]   .album-card[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { font-size: .69rem; }\n.collection-play[_ngcontent-%COMP%] { width: 100%; min-height: 36px; margin-top: 3px; padding: 0 7px; border: 1px solid #3a7048; border-radius: 999px; color: #dfffe6; background: #1b3823; font-size: .59rem; font-weight: 720; transition: background .15s, border-color .15s, transform .15s; }\n.collection-play[_ngcontent-%COMP%]:hover:not(:disabled) { border-color: #1ed760; color: #08150b; background: #1ed760; transform: translateY(-1px); }\n.collection-play[_ngcontent-%COMP%]:disabled { cursor: wait; opacity: .68; }\n.catalog-view[_ngcontent-%COMP%]   .random-flags[_ngcontent-%COMP%] { justify-content: center; }\n.album-cover[_ngcontent-%COMP%] { padding: 0; border: 0; cursor: pointer; }\n.album-title-link[_ngcontent-%COMP%] { padding: 0; overflow: hidden; border: 0; color: #f5f5f5; background: transparent; font-size: .82rem; font-weight: 680; text-align: left; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }\n.album-title-link[_ngcontent-%COMP%]:hover { text-decoration: underline; }\n.collection-view[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border: 1px solid #344339; border-radius: 5px; color: #d7e5d9; background: #1c261f; font-size: .65rem; font-weight: 650; cursor: pointer; }\n.collection-view[_ngcontent-%COMP%]:hover { border-color: #1ed760; color: #fff; }\n.collection-tracks-section[_ngcontent-%COMP%] { margin-top: 38px; }\n.collection-tracks-section[_ngcontent-%COMP%]   .home-section-head[_ngcontent-%COMP%] { margin-bottom: 14px; }\n.collection-tracks-section[_ngcontent-%COMP%]   .home-section-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1.15rem; }\n.collection-loading[_ngcontent-%COMP%] { padding: 18px; color: #999; font-size: .8rem; }\n.collection-track-list[_ngcontent-%COMP%] { margin-top: 5px; }\n.collection-back[_ngcontent-%COMP%] { margin: 0 0 18px; }\n.album-spotlight[_ngcontent-%COMP%]   .spotlight-art[_ngcontent-%COMP%] { border-radius: 9px; }\n.album-spotlight[_ngcontent-%COMP%]   .spotlight-art[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width: 100%; height: 100%; object-fit: cover; }\n.track-add-button[_ngcontent-%COMP%] { width: 34px; height: 34px; border: 1px solid #384139; border-radius: 50%; color: #1ed760; background: #151915; font-size: 1.2rem; cursor: pointer; }\n.track-add-button[_ngcontent-%COMP%]:hover { border-color: #1ed760; background: #1d2a20; }\n.track-add-button[_ngcontent-%COMP%]:disabled { opacity: .45; cursor: wait; }\n.skeleton[_ngcontent-%COMP%] { display: block; overflow: hidden; border-radius: 7px; background: linear-gradient(100deg, #202520 20%, #343b34 38%, #202520 56%); background-size: 220% 100%; animation: _ngcontent-%COMP%_skeleton-shimmer 1.35s ease-in-out infinite; }\n@keyframes _ngcontent-%COMP%_skeleton-shimmer { to { background-position-x: -220%; } }\n.skeleton-grid[_ngcontent-%COMP%] { align-items: stretch; }\n.skeleton-card[_ngcontent-%COMP%] { pointer-events: none; }\n.skeleton-circle[_ngcontent-%COMP%] { width: min(100%, 138px); aspect-ratio: 1; border-radius: 50%; }\n.skeleton-cover[_ngcontent-%COMP%] { width: 100%; aspect-ratio: 1; border-radius: 7px; }\n.skeleton-line[_ngcontent-%COMP%] { width: 76%; height: 11px; }\n.skeleton-title[_ngcontent-%COMP%] { width: 68%; height: 15px; }\n.skeleton-meta[_ngcontent-%COMP%] { width: 44%; height: 10px; }\n.skeleton-button[_ngcontent-%COMP%] { width: 100%; height: 34px; border-radius: 999px; }\n.search-skeleton[_ngcontent-%COMP%], .queue-skeleton[_ngcontent-%COMP%] { display: grid; gap: 0; border-top: 1px solid #282b28; }\n.search-skeleton-row[_ngcontent-%COMP%], .queue-skeleton-row[_ngcontent-%COMP%] { display: grid; grid-template-columns: 42px minmax(100px, 1fr) 75px; align-items: center; gap: 12px; min-height: 64px; border-bottom: 1px solid #262926; }\n.search-skeleton-row[_ngcontent-%COMP%]   .skeleton-cover[_ngcontent-%COMP%], .queue-skeleton-row[_ngcontent-%COMP%]   .skeleton-cover[_ngcontent-%COMP%] { width: 42px; height: 42px; }\n.search-skeleton-row[_ngcontent-%COMP%]   .skeleton-line[_ngcontent-%COMP%], .queue-skeleton-row[_ngcontent-%COMP%]   .skeleton-line[_ngcontent-%COMP%] { width: min(78%, 250px); }\n.search-skeleton-row[_ngcontent-%COMP%]   .skeleton-button[_ngcontent-%COMP%], .queue-skeleton-row[_ngcontent-%COMP%]   .skeleton-button[_ngcontent-%COMP%] { width: 65px; height: 28px; }\n.radio-skeleton-row[_ngcontent-%COMP%] { display: grid; grid-template-columns: 24px minmax(80px, 1fr); align-items: center; gap: 9px; min-height: 43px; padding: 0 5px; border-bottom: 1px solid #292d29; }\n.skeleton-check[_ngcontent-%COMP%] { width: 20px; height: 20px; border-radius: 5px; }\n.radio-skeleton-row[_ngcontent-%COMP%]   .skeleton-line[_ngcontent-%COMP%] { width: min(75%, 220px); }\n.radio-skeleton-list[_ngcontent-%COMP%] { display: grid; }\n.radio-skeleton-saved[_ngcontent-%COMP%] { display: grid; grid-template-columns: 38px minmax(80px, 1fr) 68px; align-items: center; gap: 11px; min-height: 62px; border-top: 1px solid #292d29; }\n.radio-skeleton-saved[_ngcontent-%COMP%]   .skeleton-circle[_ngcontent-%COMP%] { width: 38px; height: 38px; }\n.radio-skeleton-saved[_ngcontent-%COMP%]   .skeleton-line[_ngcontent-%COMP%] { width: 75%; }\n.radio-skeleton-saved[_ngcontent-%COMP%]   .skeleton-button[_ngcontent-%COMP%] { width: 64px; height: 28px; }\n@media (max-width: 760px) {\n  .catalog-intro[_ngcontent-%COMP%] { min-height: 150px; padding: 22px 19px; }\n  .catalog-intro[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], .spotlight-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: clamp(2.25rem, 10vw, 3rem); }\n  .catalog-intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:last-child { max-width: 250px; font-size: .7rem; }\n  .catalog-count[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 2.6rem; }\n  .catalog-count[_ngcontent-%COMP%] { font-size: .48rem; }\n  .artist-spotlight[_ngcontent-%COMP%] { grid-template-columns: 92px minmax(0, 1fr); gap: 15px; min-height: 180px; padding: 18px 15px; }\n  .spotlight-art[_ngcontent-%COMP%] { width: 92px; border-radius: 7px; font-size: 2.3rem; }\n  .spotlight-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 5px 0 7px; }\n  .spotlight-copy[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:not(.eyebrow) { font-size: .64rem; }\n  .spotlight-actions[_ngcontent-%COMP%] { gap: 6px; margin-top: 12px; }\n  .spotlight-actions[_ngcontent-%COMP%]   .button[_ngcontent-%COMP%] { min-height: 34px; padding-inline: 9px; font-size: .56rem; }\n  .spotlight-orbit[_ngcontent-%COMP%] { right: -20px; bottom: -45px; font-size: 12rem; }\n  .catalog-view[_ngcontent-%COMP%]   .artist-card[_ngcontent-%COMP%] { padding: 13px 8px 10px; }\n  .catalog-view[_ngcontent-%COMP%]   .artist-avatar[_ngcontent-%COMP%] { width: min(100%, 112px); }\n  .catalog-view[_ngcontent-%COMP%]   .album-card[_ngcontent-%COMP%] { padding: 9px; }\n  .collection-play[_ngcontent-%COMP%] { min-height: 34px; font-size: .53rem; }\n  .catalog-view[_ngcontent-%COMP%]   .random-flags[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { padding-inline: 5px; font-size: .48rem; }\n  .search-skeleton-row[_ngcontent-%COMP%], .queue-skeleton-row[_ngcontent-%COMP%] { grid-template-columns: 38px minmax(70px, 1fr) 36px; gap: 9px; }\n  .search-skeleton-row[_ngcontent-%COMP%]   .skeleton-cover[_ngcontent-%COMP%], .queue-skeleton-row[_ngcontent-%COMP%]   .skeleton-cover[_ngcontent-%COMP%] { width: 37px; height: 37px; }\n}\n\n.result-row[_ngcontent-%COMP%] { position: relative; grid-template-columns: 25px 42px minmax(120px, 1.5fr) minmax(70px, 1fr) 42px auto 36px 34px; }\n.collection-track-list[_ngcontent-%COMP%]   .result-row[_ngcontent-%COMP%] { grid-template-columns: 25px 42px minmax(120px, 1fr) 42px 36px 34px; }\n.track-menu-wrap[_ngcontent-%COMP%] { position: relative; display: grid; place-items: center; }\n.track-menu-trigger[_ngcontent-%COMP%] { display: grid; place-items: center; width: 31px; height: 31px; padding: 0; border: 0; border-radius: 50%; color: #aaa; background: transparent; font-size: .86rem; letter-spacing: -3px; }\n.track-menu-trigger[_ngcontent-%COMP%]:hover, .track-menu-trigger[aria-expanded=\"true\"][_ngcontent-%COMP%] { color: #fff; background: #333733; }\n.track-menu[_ngcontent-%COMP%] { position: absolute; z-index: 8; top: calc(100% + 5px); right: 0; display: grid; width: max-content; min-width: 190px; padding: 5px; border: 1px solid #3a3e3a; border-radius: 8px; background: #202320; box-shadow: 0 12px 28px #000b; }\n.track-menu[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { padding: 9px 11px; border: 0; border-radius: 5px; color: #e8e8e8; background: transparent; text-align: left; font-size: .68rem; white-space: nowrap; }\n.track-menu[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled), .track-menu[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible { color: #fff; background: #343934; outline: none; }\n.track-menu[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled { color: #777; }\n.track-menu-trigger[_ngcontent-%COMP%]:focus-visible { outline: 2px solid #1ed760; outline-offset: 2px; }\n.card-entity-menu[_ngcontent-%COMP%] { position: absolute; z-index: 6; top: 8px; right: 8px; }\n.card-entity-menu[_ngcontent-%COMP%]   .track-menu[_ngcontent-%COMP%] { top: calc(100% + 4px); }\n.entity-menu-wrap[_ngcontent-%COMP%] { flex: 0 0 31px; }\n@media (max-width: 760px) {\n  .search-view[_ngcontent-%COMP%]   .result-row[_ngcontent-%COMP%] { grid-template-columns: 38px minmax(50px, 1fr) 55px 34px 30px; gap: 7px; }\n  .collection-track-list[_ngcontent-%COMP%]   .result-row[_ngcontent-%COMP%] { grid-template-columns: 37px minmax(60px, 1fr) 30px 30px; gap: 8px; }\n  .collection-track-list[_ngcontent-%COMP%]   .result-number[_ngcontent-%COMP%], .collection-track-list[_ngcontent-%COMP%]   .result-row[_ngcontent-%COMP%]   .track-duration[_ngcontent-%COMP%] { display: none; }\n  .track-menu-trigger[_ngcontent-%COMP%] { width: 29px; height: 29px; }\n}\n\n\n.stats-view[_ngcontent-%COMP%] { display: grid; gap: 18px; }\n.stats-hero[_ngcontent-%COMP%] { position: relative; display: flex; align-items: center; min-height: 260px; padding: 32px 38px; overflow: hidden; border: 1px solid #344437; border-radius: 14px; background: radial-gradient(ellipse at 80% 45%, #315d3b9c, transparent 43%), linear-gradient(112deg, #1b291e, #111411 75%); }\n.stats-hero[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-child { position: relative; z-index: 1; max-width: 570px; }\n.stats-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 8px 0 12px; color: #fff; font-size: clamp(2.8rem, 5.4vw, 4.6rem); line-height: .98; letter-spacing: -.065em; }\n.stats-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] { color: #8de7a3; font-family: Georgia, serif; font-weight: 450; }\n.stats-hero[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-child    > p[_ngcontent-%COMP%]:not(.eyebrow) { max-width: 490px; margin: 0; color: #b4beb6; font-size: .8rem; line-height: 1.65; }\n.stats-updated[_ngcontent-%COMP%] { display: inline-block; margin-top: 15px; color: #8c9b8f; font-size: .61rem; }\n.stats-hero-art[_ngcontent-%COMP%] { position: absolute; top: 50%; right: 11%; display: grid; place-items: center; width: 230px; aspect-ratio: 1; transform: translateY(-50%); }\n.stats-disc[_ngcontent-%COMP%] { display: grid; place-items: center; width: 100%; aspect-ratio: 1; border: 1px solid #c9f6d02a; border-radius: 50%; background: repeating-radial-gradient(circle, #27362b 0 2px, #141a15 3px 6px, #253228 7px 9px); box-shadow: 0 20px 50px #0008, 0 0 65px #50b56a24; animation: _ngcontent-%COMP%_stats-vinyl 22s linear infinite; }\n.stats-disc[_ngcontent-%COMP%]::before { width: 39%; aspect-ratio: 1; border: 1px solid #a1e5ad55; border-radius: 50%; background: radial-gradient(circle, #1ed760 0 7%, #233d29 8% 22%, #111 23%); content: ''; }\n.stats-disc[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { position: absolute; color: #dfffe4; font-size: .67rem; font-weight: 850; letter-spacing: .12em; }\n.stats-hero-art[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%], .stats-hero-art[_ngcontent-%COMP%]    > b[_ngcontent-%COMP%] { position: absolute; z-index: 1; color: #b9ffd04d; font-size: 2.2rem; font-style: normal; }\n.stats-hero-art[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] { top: 2%; right: 7%; }.stats-hero-art[_ngcontent-%COMP%]    > b[_ngcontent-%COMP%] { bottom: 5%; left: 0; }\n@keyframes _ngcontent-%COMP%_stats-vinyl { to { transform: rotate(360deg); } }\n.stats-refresh[_ngcontent-%COMP%] { position: absolute; z-index: 2; top: 17px; right: 17px; display: grid; place-items: center; width: 36px; height: 36px; border: 1px solid #ffffff2a; border-radius: 50%; color: #d9e8dc; background: #10151199; font-size: 1.05rem; }\n.stats-refresh[_ngcontent-%COMP%]:hover:not(:disabled) { border-color: #1ed760; color: #1ed760; }.stats-refresh[_ngcontent-%COMP%]:disabled { cursor: wait; }\n.stats-kpis[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 11px; }\n.stats-kpi[_ngcontent-%COMP%] { display: grid; align-content: start; gap: 7px; min-height: 130px; padding: 17px 18px; border: 1px solid #292f2a; border-radius: 9px; background: linear-gradient(145deg, #191c19, #111311); }\n.stats-kpi[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { color: #8e9b91; font-size: .56rem; font-weight: 760; letter-spacing: .11em; }\n.stats-kpi[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] { color: #f5f7f5; font-size: clamp(1.65rem, 3vw, 2.45rem); line-height: 1; letter-spacing: -.055em; font-variant-numeric: tabular-nums; }\n.stats-kpi[_ngcontent-%COMP%]    > small[_ngcontent-%COMP%] { color: #898f8a; font-size: .61rem; }\n.accent-kpi[_ngcontent-%COMP%] { border-color: #34513b; background: radial-gradient(ellipse at 100% 0%, #284a3199, transparent 62%), #151a16; }\n.accent-kpi[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] { color: #a3efb1; }\n.ignored-kpi[_ngcontent-%COMP%] { border-color: #553236; background: radial-gradient(ellipse at 100% 0%, #54292f55, transparent 62%), #191415; }\n.ignored-kpi[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] { color: #ff9d9d; }\n.stats-panels[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }\n.stats-panel[_ngcontent-%COMP%] { min-width: 0; padding: 19px 20px; border: 1px solid #292e2a; border-radius: 10px; background: #121512; }\n.stats-panel-head[_ngcontent-%COMP%] { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px; margin-bottom: 17px; }\n.stats-panel-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 4px 0 0; color: #f0f2f0; font-size: .96rem; letter-spacing: -.02em; }\n.stats-panel-head[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { color: #89918b; font-size: .59rem; }\n.listening-timeline[_ngcontent-%COMP%] { grid-column: 1 / -1; }\n.listening-timeline[_ngcontent-%COMP%]   .stats-panel-head[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 5px; }\n.listening-timeline[_ngcontent-%COMP%]   .stats-panel-head[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { width: 7px; height: 7px; margin-left: 5px; border-radius: 50%; background: #42d36a; }\n.listening-timeline[_ngcontent-%COMP%]   .stats-panel-head[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]   .legend-ignored[_ngcontent-%COMP%] { background: #ed777e; }\n.listening-chart[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 8px; min-height: 145px; padding-top: 8px; border-bottom: 1px solid #323833; }\n.listening-month[_ngcontent-%COMP%] { display: grid; grid-template-rows: 112px auto; justify-items: center; gap: 7px; min-width: 0; }\n.listening-bars[_ngcontent-%COMP%] { display: flex; align-items: end; justify-content: center; gap: 3px; width: 100%; height: 112px; border-bottom: 1px solid #252a26; }\n.listening-bars[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] { display: block; width: min(15px, 35%); min-height: 0; border-radius: 3px 3px 0 0; }\n.listened-bar[_ngcontent-%COMP%] { background: linear-gradient(0deg, #187d36, #48de70); }\n.ignored-bar[_ngcontent-%COMP%] { background: linear-gradient(0deg, #9e4149, #f1848a); }\n.listening-month[_ngcontent-%COMP%]    > small[_ngcontent-%COMP%] { color: #929a94; font-size: .52rem; text-transform: capitalize; }\n.recent-status[_ngcontent-%COMP%] { display: grid; place-items: center; width: 25px; height: 25px; border-radius: 50%; color: #74e692; background: #1d3925; font-size: .72rem; }\n.recent-status.recent-ignored[_ngcontent-%COMP%] { color: #ff999e; background: #3d2226; }\n.stats-bars[_ngcontent-%COMP%] { display: grid; gap: 15px; }\n.stats-bar-row[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 6px; }\n.stats-bar-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { overflow: hidden; color: #dce3dd; font-size: .68rem; font-weight: 630; text-overflow: ellipsis; white-space: nowrap; }\n.stats-bar-row[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { flex: 0 0 auto; color: #858e87; font-size: .57rem; }\n.stats-bar-track[_ngcontent-%COMP%] { display: block; height: 5px; overflow: hidden; border-radius: 9px; background: #252a26; }\n.stats-bar-track[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #188a3b, #48e578); }\n.decade-chart[_ngcontent-%COMP%] { display: flex; align-items: end; justify-content: space-around; gap: 8px; min-height: 195px; padding: 10px 0 0; border-bottom: 1px solid #323833; }\n.decade-column[_ngcontent-%COMP%] { display: flex; align-items: center; flex-direction: column; justify-content: end; gap: 6px; height: 182px; min-width: 0; }\n.decade-column[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] { color: #b8c7bc; font-size: .58rem; font-variant-numeric: tabular-nums; }\n.decade-bar[_ngcontent-%COMP%] { display: flex; align-items: end; width: clamp(18px, 3vw, 30px); height: 130px; overflow: hidden; border-radius: 5px 5px 2px 2px; background: #202620; }\n.decade-bar[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { display: block; width: 100%; min-height: 5px; border-radius: 5px 5px 0 0; background: linear-gradient(0deg, #147533, #53e17b); }\n.decade-column[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { overflow: hidden; max-width: 65px; color: #929a94; font-size: .53rem; text-overflow: ellipsis; white-space: nowrap; }\n.stats-rank-list[_ngcontent-%COMP%] { display: grid; }\n.recent-panel[_ngcontent-%COMP%] { grid-column: 1 / -1; }\n.stats-rank-row[_ngcontent-%COMP%] { display: grid; grid-template-columns: 25px 40px minmax(0, 1fr); align-items: center; gap: 10px; min-height: 59px; border-top: 1px solid #252a26; }\n.stats-rank-number[_ngcontent-%COMP%] { color: #69736c; font-size: .59rem; font-variant-numeric: tabular-nums; }\n.stats-rank-art[_ngcontent-%COMP%] { display: grid; place-items: center; width: 40px; height: 40px; overflow: hidden; color: #d9e8dc; background: linear-gradient(135deg, #46624b, #1d2c21); font-size: .95rem; font-weight: 750; }\n.artist-rank-art[_ngcontent-%COMP%] { border-radius: 50%; }.album-rank-art[_ngcontent-%COMP%] { border-radius: 5px; }\n.stats-rank-art[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width: 100%; height: 100%; object-fit: cover; }\n.stats-rank-info[_ngcontent-%COMP%] { display: grid; gap: 3px; min-width: 0; }\n.stats-rank-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { overflow: hidden; color: #e2e6e2; font-size: .68rem; font-weight: 620; text-overflow: ellipsis; white-space: nowrap; }\n.stats-rank-info[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { overflow: hidden; color: #89918b; font-size: .56rem; text-overflow: ellipsis; white-space: nowrap; }\n.stats-rank-info[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] { display: block; height: 3px; margin-top: 2px; overflow: hidden; border-radius: 6px; background: #262b27; }\n.stats-rank-info[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%]    > b[_ngcontent-%COMP%] { display: block; height: 100%; border-radius: inherit; background: #31bd58; }\n.stats-empty[_ngcontent-%COMP%] { margin: 25px 0; color: #8d968f; font-size: .68rem; }\n.stats-skeleton[_ngcontent-%COMP%] { align-items: stretch; }\n.stats-skeleton[_ngcontent-%COMP%]   .stats-kpi[_ngcontent-%COMP%] { min-height: 130px; }\n.stats-skeleton[_ngcontent-%COMP%]   .skeleton-line[_ngcontent-%COMP%] { margin-top: 8px; }\n.stats-skeleton-panels[_ngcontent-%COMP%]   .stats-panel[_ngcontent-%COMP%] { display: grid; align-content: start; gap: 12px; min-height: 210px; }\n.stats-skeleton-panels[_ngcontent-%COMP%]   .stats-panel[_ngcontent-%COMP%]:first-child { grid-column: 1 / -1; }\n@media (max-width: 980px) { .stats-hero-art[_ngcontent-%COMP%] { right: 5%; opacity: .7; }.stats-kpis[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\n@media (max-width: 760px) {\n  .stats-view[_ngcontent-%COMP%] { gap: 12px; }\n  .stats-hero[_ngcontent-%COMP%] { min-height: 220px; padding: 24px 20px; }\n  .stats-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: clamp(2.65rem, 12vw, 3.5rem); }\n  .stats-hero[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:first-child    > p[_ngcontent-%COMP%]:not(.eyebrow) { max-width: 260px; font-size: .69rem; }\n  .stats-hero-art[_ngcontent-%COMP%] { right: -40px; width: 170px; opacity: .48; }\n  .stats-updated[_ngcontent-%COMP%] { max-width: 210px; font-size: .55rem; }\n  .stats-refresh[_ngcontent-%COMP%] { top: 12px; right: 12px; }\n  .stats-kpis[_ngcontent-%COMP%] { gap: 8px; }\n  .stats-kpi[_ngcontent-%COMP%] { min-height: 112px; padding: 13px 12px; }\n  .stats-kpi[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] { font-size: clamp(1.45rem, 7vw, 2rem); }\n  .stats-kpi[_ngcontent-%COMP%]    > small[_ngcontent-%COMP%] { font-size: .55rem; }\n  .stats-panels[_ngcontent-%COMP%] { grid-template-columns: 1fr; gap: 10px; }\n  .listening-timeline[_ngcontent-%COMP%] { grid-column: auto; overflow: hidden; }\n  .recent-panel[_ngcontent-%COMP%] { grid-column: auto; }\n  .listening-chart[_ngcontent-%COMP%] { grid-template-columns: repeat(12, minmax(34px, 1fr)); gap: 4px; overflow-x: auto; }\n  .stats-panel[_ngcontent-%COMP%] { padding: 15px; }\n  .decade-chart[_ngcontent-%COMP%] { justify-content: flex-start; gap: 12px; overflow-x: auto; }\n  .decade-column[_ngcontent-%COMP%] { flex: 1 0 29px; }\n}\n.album-cover[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%], .artist-avatar[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] { position: absolute; inset: 0; }\n.album-cover[_ngcontent-%COMP%]::before { z-index: 1; pointer-events: none; }\n.album-cover[_ngcontent-%COMP%]   .play-fab[_ngcontent-%COMP%] { z-index: 2; }\n.cover-art[_ngcontent-%COMP%], .playing-cover[_ngcontent-%COMP%], .entity-glyph[_ngcontent-%COMP%] { overflow: hidden; }\n.entity-glyph[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] { border-radius: inherit; }\n@media (max-width: 1080px) { .home-shortcuts[_ngcontent-%COMP%] { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\n@media (max-width: 760px) { .home-shortcuts[_ngcontent-%COMP%] { grid-template-columns: 1fr; } }\n\n\n.random-flags[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 5px; }\n.random-flags[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-height: 27px; padding: 0 8px; border: 1px solid #3a403a; border-radius: 999px; color: #a9afa9; background: #171a17; font-size: .57rem; transition: color .15s, border-color .15s, background .15s; }\n.random-flags[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover { color: #fff; border-color: #777; }\n.random-flags[_ngcontent-%COMP%]   button.flag-active[_ngcontent-%COMP%] { color: #fff; border-color: #f04452; background: #a91f2b; box-shadow: 0 0 0 1px #f0445233; }\n.random-flags[_ngcontent-%COMP%]   button.flag-active[_ngcontent-%COMP%]:hover { color: #fff; border-color: #ff727c; background: #c52a37; }\n.random-flags[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible { outline: 2px solid #f04452; outline-offset: 2px; }\n.card-random-flags[_ngcontent-%COMP%] { justify-content: center; margin-top: 4px; }\n.card-random-flags[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { padding-inline: 6px; font-size: .53rem; }\n.compact-random-flags[_ngcontent-%COMP%] { gap: 3px; }\n.compact-random-flags[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-width: 30px; min-height: 25px; padding: 0 3px; font-size: .58rem; font-weight: 750; }\n.entity-row[_ngcontent-%COMP%]   .random-flags[_ngcontent-%COMP%] { flex-wrap: nowrap; }\n.radio-layout[_ngcontent-%COMP%] { display: grid; grid-template-columns: minmax(300px, .9fr) minmax(300px, 1.1fr); gap: 18px; align-items: start; }\n.radio-editor[_ngcontent-%COMP%], .saved-radios[_ngcontent-%COMP%] { min-width: 0; padding: 20px; border: 1px solid #292d29; border-radius: 10px; background: #121512; }\n.radio-editor-head[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }\n.radio-editor-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 4px 0 0; color: #f3f3f3; font-size: 1rem; letter-spacing: -.02em; }\n.radio-editor-head[_ngcontent-%COMP%]   .text-button[_ngcontent-%COMP%] { width: auto; }\n.radio-name-field[_ngcontent-%COMP%] { display: grid; gap: 8px; margin-bottom: 16px; color: #bcbfbc; font-size: .68rem; font-weight: 650; }\n.radio-name-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { height: 42px; padding: 0 12px; border: 1px solid #383d38; border-radius: 6px; outline: none; color: #fff; background: #1b1f1b; font-size: .77rem; }\n.radio-name-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus { border-color: #1ed760; box-shadow: 0 0 0 2px #1ed76033; }\n.radio-editor[_ngcontent-%COMP%]   .catalog-search[_ngcontent-%COMP%] { max-width: none; margin: 0 0 10px; }\n.radio-artist-list[_ngcontent-%COMP%] { max-height: 330px; overflow: auto; border-top: 1px solid #292d29; }\n.radio-artist-choice[_ngcontent-%COMP%] { display: grid; grid-template-columns: 24px minmax(0, 1fr) auto; align-items: center; gap: 9px; width: 100%; min-height: 43px; padding: 0 5px; border: 0; border-bottom: 1px solid #292d29; color: #e3e5e3; background: transparent; text-align: left; font-size: .71rem; }\n.radio-artist-choice[_ngcontent-%COMP%]:hover, .radio-artist-choice.selected[_ngcontent-%COMP%] { background: #1b211c; }\n.radio-artist-choice[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #888; font-size: .6rem; }\n.radio-check[_ngcontent-%COMP%] { display: grid; place-items: center; width: 20px; height: 20px; border: 1px solid #4b514b; border-radius: 5px; color: #111; background: transparent; font-size: .68rem; }\n.radio-artist-choice.selected[_ngcontent-%COMP%]   .radio-check[_ngcontent-%COMP%] { border-color: #1ed760; background: #1ed760; }\n.radio-editor-footer[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 14px; color: #9a9f9a; font-size: .65rem; }\n.radio-editor-footer[_ngcontent-%COMP%]   .button[_ngcontent-%COMP%] { min-height: 37px; font-size: .67rem; }\n.saved-radio[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 11px; min-height: 62px; border-top: 1px solid #292d29; }\n.saved-radio-icon[_ngcontent-%COMP%] { display: grid; place-items: center; flex: 0 0 38px; height: 38px; border-radius: 7px; color: #111; background: linear-gradient(140deg, #1ed760, #a6e99a); font-size: 1.15rem; }\n.saved-radio[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { display: grid; gap: 4px; min-width: 0; flex: 1; }\n.saved-radio[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { overflow: hidden; color: #eee; font-size: .74rem; text-overflow: ellipsis; white-space: nowrap; }\n.saved-radio[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #888; font-size: .6rem; }\n.radio-edit[_ngcontent-%COMP%] { display: grid; place-items: center; width: 30px; height: 30px; border: 1px solid #3b403b; border-radius: 50%; color: #c6c9c6; background: transparent; }\n.radio-edit[_ngcontent-%COMP%]:hover { color: #fff; border-color: #888; }\n@media (max-width: 900px) { .radio-layout[_ngcontent-%COMP%] { grid-template-columns: 1fr; } }\n@media (max-width: 760px) {\n  .result-row[_ngcontent-%COMP%] { grid-template-columns: 38px minmax(70px, 1fr) 55px 34px; }\n  .result-row[_ngcontent-%COMP%]   .compact-random-flags[_ngcontent-%COMP%] { display: flex; }\n  .entity-row[_ngcontent-%COMP%] { flex-wrap: wrap; padding-block: 8px; }\n  .entity-row[_ngcontent-%COMP%]   .random-flags[_ngcontent-%COMP%] { margin-left: 48px; }\n  .entity-row[_ngcontent-%COMP%]   .secondary-entity-action[_ngcontent-%COMP%] { margin-left: auto; }\n  .radios-view[_ngcontent-%COMP%]   .radio-editor[_ngcontent-%COMP%], .radios-view[_ngcontent-%COMP%]   .saved-radios[_ngcontent-%COMP%] { padding: 15px; }\n  .mobile-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { min-width: 0; flex: 1; padding-inline: 2px; font-size: .54rem; }\n}\n.result-row[_ngcontent-%COMP%] { grid-template-columns: 25px 42px minmax(130px, 1.5fr) minmax(80px, 1fr) 42px 55px 36px; }\n@media (max-width: 760px) { .result-row[_ngcontent-%COMP%] { grid-template-columns: 38px minmax(70px, 1fr) 55px 34px; } }\n\n\n.podcast-hero[_ngcontent-%COMP%] { position: relative; overflow: hidden; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 32px 36px; border-radius: 14px; background: linear-gradient(110deg, #1d3828, #14221a 65%, #1c3b28); }\n.podcast-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { margin: 9px 0; color: #fff; font-size: clamp(2rem, 3.8vw, 3.1rem); line-height: 1.08; letter-spacing: -.045em; }\n.podcast-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] { color: #48df79; font-family: Georgia, serif; font-weight: 400; }\n.podcast-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:not(.eyebrow) { max-width: 520px; margin: 0; color: #b6c8ba; font-size: .82rem; line-height: 1.6; }\n.podcast-hero-icon[_ngcontent-%COMP%] { display: grid; place-items: center; flex: 0 0 110px; height: 110px; border: 1px solid #ffffff20; border-radius: 50%; color: #a7e7b6; background: #ffffff0a; font-size: 4rem; }\n.podcast-form[_ngcontent-%COMP%] { margin: 18px 0 34px; padding: 17px 20px; border: 1px solid #303a31; border-radius: 12px; background: #171d19; }\n.podcast-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { display: block; color: #f3f5f3; font-size: .78rem; font-weight: 700; }\n.podcast-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { margin-left: 9px; color: #a3afa5; font-size: .7rem; font-weight: 400; }\n.podcast-form-controls[_ngcontent-%COMP%] { display: flex; gap: 10px; margin-top: 11px; }\n.podcast-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { flex: 1 1 auto; min-width: 0; padding: 11px 13px; border: 1px solid #465047; border-radius: 7px; color: #fff; background: #0e1410; font: inherit; font-size: .78rem; }\n.podcast-list-heading[_ngcontent-%COMP%] { display: flex; align-items: end; justify-content: space-between; margin-bottom: 15px; }\n.podcast-list-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 5px 0 0; font-size: 1.35rem; }\n.podcast-list-heading[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { color: #9aa69c; font-size: .72rem; }\n.podcast-grid-card[_ngcontent-%COMP%]   .podcast-cover[_ngcontent-%COMP%] { padding: 0; border: 0; background: linear-gradient(135deg, #397c50, #1c3b28); cursor: pointer; }\n.podcast-grid-card[_ngcontent-%COMP%]   .podcast-grid-meta[_ngcontent-%COMP%] { min-height: 2.4em; overflow: visible; line-height: 1.2; white-space: normal; }\n.podcast-grid-card[_ngcontent-%COMP%]   .collection-view[_ngcontent-%COMP%] { margin-top: auto; }\n.podcast-grid-delete[_ngcontent-%COMP%] { align-self: flex-start; padding: 4px 0; color: #aeb8af; font-size: .65rem; }\n.podcast-grid-delete[_ngcontent-%COMP%]:hover { color: #fff; }\n.podcast-card[_ngcontent-%COMP%] { margin: 0 0 10px; overflow: hidden; border: 1px solid #303a31; border-radius: 11px; background: #171d19; }\n.podcast-header[_ngcontent-%COMP%] { display: grid; grid-template-columns: 64px minmax(0, 1fr) auto auto; align-items: center; gap: 16px; padding: 14px 18px; }\n.podcast-art[_ngcontent-%COMP%] { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 9px; color: #b5ffcb; background: linear-gradient(135deg, #397c50, #1c3b28); font-size: 2rem; }\n.podcast-details[_ngcontent-%COMP%] { min-width: 0; }.podcast-details[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] { color: #8edca4; font-size: .58rem; }.podcast-details[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 5px 0; color: #fff; font-size: 1rem; line-height: 1.25; overflow-wrap: anywhere; }.podcast-details[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; color: #aab8ad; font-size: .69rem; }\n.podcast-expand[_ngcontent-%COMP%], .episode-queue[_ngcontent-%COMP%] { color: #e0e8e1; border: 1px solid #526055; background: transparent; }.podcast-expand[_ngcontent-%COMP%] { white-space: nowrap; }.podcast-delete[_ngcontent-%COMP%] { color: #aeb8af; }.podcast-delete[_ngcontent-%COMP%]:hover { color: #fff; }\n.podcast-episodes[_ngcontent-%COMP%] { padding: 0 18px 12px; }.podcast-episode[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 10px; padding: 14px 0; border-top: 1px solid #303a31; }.podcast-episode[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { flex: 1; min-width: 0; }.podcast-episode[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: #f1f5f1; font-size: .81rem; line-height: 1.4; }.podcast-episode[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 5px 0 0; color: #aab8ad; font-size: .68rem; }.episode-play[_ngcontent-%COMP%] { color: #102015; background: #1ed760; }.podcast-more[_ngcontent-%COMP%] { margin: 10px 0; padding: 9px 14px; border: 1px solid #526055; border-radius: 999px; color: #e0e8e1; background: transparent; font-size: .72rem; }.podcast-empty[_ngcontent-%COMP%] { display: grid; justify-items: center; gap: 10px; padding: 45px 20px; border: 1px dashed #465047; border-radius: 12px; text-align: center; }.podcast-empty[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { color: #1ed760; font-size: 2rem; }.podcast-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .podcast-no-episodes[_ngcontent-%COMP%] { color: #aab8ad; }\n\n.main-area[_ngcontent-%COMP%] { padding-bottom: 110px; }.browser-player[_ngcontent-%COMP%] { position: fixed; z-index: 8; right: 0; bottom: 0; left: 242px; display: grid; grid-template-columns: minmax(170px, 1fr) minmax(230px, 1.2fr) minmax(130px, 1fr); align-items: center; gap: 22px; min-height: 84px; padding: 10px 28px; border-top: 1px solid #303b32; background: #111713f7; box-shadow: 0 -8px 30px #0005; backdrop-filter: blur(18px); }\n.browser-player-info[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 12px; min-width: 0; }.browser-player-info[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { display: grid; gap: 5px; min-width: 0; }.browser-player-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .browser-player-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }.browser-player-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: #fff; font-size: .77rem; }.browser-player-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #9ba99e; font-size: .68rem; }.browser-player-art[_ngcontent-%COMP%] { display: grid; place-items: center; flex: 0 0 48px; height: 48px; overflow: hidden; border-radius: 7px; color: #a4e7b5; background: #24432e; font-size: 1.4rem; }.browser-player-art[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width: 100%; height: 100%; object-fit: cover; }\n.player-center[_ngcontent-%COMP%] { display: grid; gap: 6px; min-width: 0; }.player-controls[_ngcontent-%COMP%] { display: flex; justify-content: center; align-items: center; gap: 15px; }.player-label[_ngcontent-%COMP%] { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }.player-play[_ngcontent-%COMP%], .player-skip[_ngcontent-%COMP%], .player-extra[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { display: grid; place-items: center; padding: 0; border: 0; cursor: pointer; }.player-play[_ngcontent-%COMP%] { width: 34px; height: 34px; border-radius: 50%; color: #0e1a11; background: #f3f6f3; font-size: .8rem; }.player-play[_ngcontent-%COMP%]:hover:not(:disabled) { background: #1ed760; }.player-skip[_ngcontent-%COMP%], .player-extra[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { color: #b5c3b8; background: transparent; font-size: .9rem; }.player-skip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { margin-left: -3px; }.player-skip[_ngcontent-%COMP%] { display: flex; }.player-play[_ngcontent-%COMP%]:disabled, .player-skip[_ngcontent-%COMP%]:disabled { opacity: .35; cursor: default; }.player-progress[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 9px; color: #a0ada2; font-size: .6rem; font-variant-numeric: tabular-nums; }.player-progress[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { flex: 1; min-width: 0; }.browser-player[_ngcontent-%COMP%]   input[type=range][_ngcontent-%COMP%] { height: 4px; accent-color: #1ed760; cursor: pointer; }.player-extra[_ngcontent-%COMP%] { display: flex; justify-content: flex-end; align-items: center; gap: 10px; color: #9ba99e; font-size: .7rem; }.player-extra[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { width: 80px; }.player-extra[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { margin-left: 10px; font-size: 1.35rem; }\n.queue-row[_ngcontent-%COMP%] { grid-template-columns: 22px 24px 42px minmax(130px,1.45fr) minmax(90px,1fr) 42px 120px; }\n@media (max-width: 1080px) { .browser-player[_ngcontent-%COMP%] { left: 210px; padding-inline: 20px; } }\n@media (max-width: 760px) {\n  .main-area[_ngcontent-%COMP%] { padding-bottom: 165px; }.podcast-hero[_ngcontent-%COMP%] { padding: 23px; }.podcast-hero-icon[_ngcontent-%COMP%] { flex-basis: 65px; height: 65px; font-size: 2.5rem; }.podcast-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: block; margin: 5px 0 0; }.podcast-form-controls[_ngcontent-%COMP%] { flex-wrap: wrap; }.podcast-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { flex-basis: 100%; }.podcast-header[_ngcontent-%COMP%] { grid-template-columns: 52px minmax(0,1fr) auto; gap: 10px; padding: 13px; }.podcast-art[_ngcontent-%COMP%] { width: 52px; height: 52px; }.podcast-expand[_ngcontent-%COMP%] { grid-column: 2; justify-self: start; }.podcast-delete[_ngcontent-%COMP%] { grid-column: 3; }.podcast-episodes[_ngcontent-%COMP%] { padding-inline: 13px; }.podcast-episode[_ngcontent-%COMP%] { flex-wrap: wrap; }.podcast-episode[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { flex-basis: 100%; }\n  .browser-player[_ngcontent-%COMP%] { left: 0; bottom: calc(64px + env(safe-area-inset-bottom)); grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px; min-height: 76px; padding: 9px 14px; }.browser-player-info[_ngcontent-%COMP%] { grid-column: 1; grid-row: 1; }.browser-player-art[_ngcontent-%COMP%] { flex-basis: 40px; height: 40px; }.player-center[_ngcontent-%COMP%] { display: contents; }.player-controls[_ngcontent-%COMP%] { grid-column: 2; grid-row: 1; }.player-progress[_ngcontent-%COMP%] { grid-column: 1 / -1; grid-row: 2; }.player-progress[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: .58rem; }.player-extra[_ngcontent-%COMP%] { display: none; }.queue-row[_ngcontent-%COMP%] { grid-template-columns: 16px 37px minmax(80px,1fr) 98px; }.row-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { width: 23px; }\n}\n\n.podcast-art[_ngcontent-%COMP%] { overflow: hidden; }\n.podcast-art[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width: 100%; height: 100%; object-fit: cover; }\n\n\n.podcast-heading-actions[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 18px; color: #9aa69c; font-size: .72rem; }\n.podcast-latest-link[_ngcontent-%COMP%] { border: 0; color: #7ce69b; background: transparent; font-size: .72rem; font-weight: 700; }\n.latest-heading[_ngcontent-%COMP%] { margin: 8px 0 42px; }.latest-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:last-child { line-height: 1.5; }\n.latest-toolbar[_ngcontent-%COMP%] { display: flex; align-items: end; justify-content: space-between; gap: 16px; margin-bottom: 16px; }.latest-toolbar[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 6px 0 0; font-size: 1.3rem; }\n.latest-filter[_ngcontent-%COMP%] { padding: 9px 14px; border: 1px solid #465148; border-radius: 999px; color: #c1ccc3; background: #171d19; font-size: .7rem; white-space: nowrap; }.latest-filter.active[_ngcontent-%COMP%] { color: #a7f2bc; border-color: #3a8b51; background: #173421; }\n.latest-list[_ngcontent-%COMP%] { border-top: 1px solid #2d352e; }.latest-episode[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 16px; min-height: 91px; padding: 14px 8px; border-bottom: 1px solid #2d352e; }.latest-episode[_ngcontent-%COMP%]:hover { background: #ffffff06; }.latest-art[_ngcontent-%COMP%] { display: grid; place-items: center; flex: 0 0 60px; height: 60px; overflow: hidden; border-radius: 8px; color: #b5ffcb; background: linear-gradient(135deg,#397c50,#1c3b28); font-size: 1.6rem; }.latest-art[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] { width: 100%; height: 100%; object-fit: cover; }.latest-copy[_ngcontent-%COMP%] { display: grid; flex: 1; min-width: 0; gap: 5px; }.latest-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: #f5f8f5; font-size: .84rem; line-height: 1.35; overflow-wrap: anywhere; }.latest-show[_ngcontent-%COMP%] { color: #8be4a4; font-size: .67rem; font-weight: 700; }.latest-meta[_ngcontent-%COMP%] { color: #9aa99d; font-size: .67rem; }.listened-badge[_ngcontent-%COMP%] { display: inline-block; margin-left: 8px; color: #81dfa0; font-size: .65rem; font-weight: 700; white-space: nowrap; }.episode-actions[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 8px; }.episode-icon-action[_ngcontent-%COMP%], .episode-status[_ngcontent-%COMP%] { display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border: 1px solid #48564a; border-radius: 50%; color: #c4d2c7; background: transparent; font-size: 1rem; }.episode-status[_ngcontent-%COMP%]:hover, .episode-icon-action[_ngcontent-%COMP%]:hover { border-color: #86e6a1; color: #86e6a1; }.episode-status[_ngcontent-%COMP%]:disabled { opacity: .5; }.listened[_ngcontent-%COMP%]   .latest-copy[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { color: #aeb8af; }\n@media (max-width: 760px) { .podcast-heading-actions[_ngcontent-%COMP%] { gap: 8px; flex-direction: column; align-items: end; }.latest-heading[_ngcontent-%COMP%] { align-items: flex-start; flex-direction: column; margin-bottom: 30px; }.latest-toolbar[_ngcontent-%COMP%] { align-items: center; }.latest-episode[_ngcontent-%COMP%] { flex-wrap: wrap; gap: 10px; }.latest-art[_ngcontent-%COMP%] { flex-basis: 48px; height: 48px; }.latest-copy[_ngcontent-%COMP%] { flex-basis: calc(100% - 60px); }.episode-actions[_ngcontent-%COMP%] { margin-left: 58px; }.latest-filter[_ngcontent-%COMP%] { font-size: .62rem; } }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(App, [{
        type: Component,
        args: [{ selector: 'app-root', imports: [FormsModule, AlexaLogs], template: "@if (booting()) {\n  <main class=\"boot-screen\" aria-label=\"Cargando\">\n    <span class=\"brand-mark\"><span></span><span></span><span></span></span>\n    <span class=\"boot-label\">Preparando tu m\u00FAsica\u2026</span>\n  </main>\n} @else if (!auth.configured) {\n  <main class=\"setup-screen\">\n    <div class=\"setup-card\">\n      <span class=\"brand-mark\"><span></span><span></span><span></span></span>\n      <p class=\"eyebrow\">MI M\u00DASICA \u00B7 ALEXA</p>\n      <h1>Tu m\u00FAsica,<br>en su sitio.</h1>\n      <p class=\"setup-copy\">No se encontr\u00F3 una configuraci\u00F3n Firebase v\u00E1lida. Revisa las variables <code>VITE_FIREBASE_*</code> de <code>.env.local</code> y vuelve a iniciar la app.</p>\n      <div class=\"setup-note\"><span class=\"dot\"></span> La configuraci\u00F3n se guarda en el proyecto, nunca se pide por esta pantalla.</div>\n    </div>\n  </main>\n} @else if (!auth.user()) {\n  <main class=\"login-screen\">\n    <section class=\"login-art\" aria-label=\"Gestor de m\u00FAsica\">\n      <div class=\"art-top\"><span class=\"brand\"><span class=\"brand-mark\"><span></span><span></span><span></span></span> RITMO DIGITAL</span><span class=\"art-status\"><i></i> TU BIBLIOTECA</span></div>\n      <div class=\"art-center\">\n        <div class=\"vinyl\"><div class=\"vinyl-groove\"></div><div class=\"vinyl-label\"><span class=\"brand-mark\"><span></span><span></span><span></span></span></div></div>\n        <span class=\"floating-note note-one\">\u266B</span><span class=\"floating-note note-two\">\u266A</span>\n        <p class=\"art-caption\">La banda sonora<br>de tu d\u00EDa.</p>\n      </div>\n      <div class=\"art-footer\"><span>IBROADCAST LIBRARY</span><span>01 \u2014 03</span></div>\n    </section>\n    <section class=\"login-side\">\n      <div class=\"login-mobile-brand\"><span class=\"brand-mark\"><span></span><span></span><span></span></span><span>RITMO DIGITAL</span></div>\n      <div class=\"login-form\">\n        <p class=\"eyebrow\">ACCESO PERSONAL</p>\n        <h1>Hola de nuevo.</h1>\n        <p class=\"login-intro\">Entra con Google para ordenar lo que sonar\u00E1 despu\u00E9s.</p>\n        @if (error() || auth.authError()) { <p class=\"inline-error\" role=\"alert\"><span>!</span>{{ error() || auth.authError() }}</p> }\n        <button class=\"button google-submit\" type=\"button\" (click)=\"signInWithGoogle()\" [disabled]=\"busy()\">\n          @if (busy()) { <span class=\"spinner\"></span> Conectando con Google\u2026 } @else {\n            <svg class=\"google-mark\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path fill=\"#EA4335\" d=\"M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z\"/><path fill=\"#4285F4\" d=\"M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.92c-.58 2.96-2.26 5.48-4.77 7.18l7.73 6C44.39 38.02 46.98 31.92 46.98 24.55Z\"/><path fill=\"#FBBC05\" d=\"M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z\"/><path fill=\"#34A853\" d=\"M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z\"/></svg>\n            Continuar con Google <span class=\"button-arrow\">\u2192</span>\n          }\n        </button>\n        <p class=\"login-foot\">Acceso protegido con tu cuenta de Google</p>\n      </div>\n      <div class=\"login-bottom\"><span>RITMO DIGITAL</span><span>HECHO PARA ESCUCHAR</span></div>\n    </section>\n  </main>\n} @else if (!linked()) {\n  <main class=\"pair-screen\">\n    <header class=\"pair-topbar\"><a class=\"brand\" (click)=\"signOut()\"><span class=\"brand-mark\"><span></span><span></span><span></span></span> RITMO DIGITAL</a><button class=\"account-pill\" (click)=\"signOut()\"><span class=\"avatar\">{{ auth.email.charAt(0).toUpperCase() }}</span><span>{{ auth.email }}</span><span class=\"logout-icon\">\u2197</span></button></header>\n    <section class=\"pair-card\">\n      <div class=\"pair-illustration\"><div class=\"echo-ring ring-a\"></div><div class=\"echo-ring ring-b\"></div><div class=\"echo-device\"><span class=\"echo-light\"></span><span class=\"echo-line\"></span></div><div class=\"pair-orbit\"><span class=\"brand-mark\"><span></span><span></span><span></span></span></div></div>\n      <p class=\"eyebrow\">UN SOLO PASO</p>\n      <h1>Conecta tu<br><em>cola con Alexa.</em></h1>\n      <p class=\"pair-copy\">As\u00ED podr\u00E1s ordenar desde aqu\u00ED las canciones que escucha tu Echo.</p>\n      @if (pairCode()) {\n        <div class=\"pair-code-wrap\">\n          <span class=\"pair-step\">C\u00D3DIGO DE EMPAREJAMIENTO</span>\n          <div class=\"pair-code\">{{ pairCode() }}</div>\n          <ol class=\"pair-instructions\"><li>Abre la skill de m\u00FAsica en tu Echo.</li><li>Di <strong>\u00ABvincula la cola {{ pairCode() }}\u00BB</strong>.</li><li>Cuando Alexa confirme, comprueba el v\u00EDnculo.</li></ol>\n          <button class=\"button primary pair-check\" (click)=\"checkPairing()\" [disabled]=\"pairLoading()\">{{ pairLoading() ? 'Comprobando\u2026' : 'Ya lo he vinculado' }} <span>\u2192</span></button>\n          <button class=\"text-button\" (click)=\"startPairing()\">Generar otro c\u00F3digo</button>\n        </div>\n      } @else {\n        <button class=\"button primary pair-start\" (click)=\"startPairing()\" [disabled]=\"pairLoading()\">{{ pairLoading() ? 'Preparando c\u00F3digo\u2026' : 'Vincular con Alexa' }} <span>\u2192</span></button>\n      }\n      @if (error()) { <p class=\"inline-error centered\" role=\"alert\"><span>!</span>{{ error() }}</p> }\n      <p class=\"pair-expiry\">El c\u00F3digo es de un solo uso y caduca a los 10 minutos.</p>\n    </section>\n    <p class=\"pair-bottom\">MI M\u00DASICA, A TU MANERA <span>\u2022</span> {{ auth.email }}</p>\n  </main>\n} @else {\n  <div class=\"app-shell\">\n    <aside class=\"sidebar\">\n      <a class=\"brand sidebar-brand\" (click)=\"openQueue()\"><span class=\"brand-mark\"><span></span><span></span><span></span></span><span>RITMO<br>DIGITAL</span></a>\n      <div class=\"sidebar-label\">TU BIBLIOTECA</div>\n      <nav class=\"main-nav\" aria-label=\"Navegaci\u00F3n principal\">\n        <button [class.active]=\"view() === 'home'\" (click)=\"openHome()\"><span class=\"nav-icon\">\u2302</span><span>Inicio</span></button>\n        <button [class.active]=\"view() === 'search'\" (click)=\"openSearch()\"><span class=\"nav-icon search-icon\">\u2315</span><span>Buscar</span></button>\n        <button [class.active]=\"view() === 'artists'\" (click)=\"openArtists()\"><span class=\"nav-icon\">\u266C</span><span>Artistas</span></button>\n        <button [class.active]=\"view() === 'albums' || view() === 'album'\" (click)=\"openAlbums()\"><span class=\"nav-icon\">\u25A6</span><span>\u00C1lbumes</span></button>\n        <button [class.active]=\"view() === 'podcasts'\" (click)=\"openPodcasts()\"><span class=\"nav-icon\">\u25C9</span><span>Podcasts</span></button><button [class.active]=\"view() === 'podcast-latest'\" (click)=\"openPodcastLatest()\"><span class=\"nav-icon\">\u2726</span><span>\u00DAltimos episodios</span></button>\n        <button [class.active]=\"view() === 'radios'\" (click)=\"openRadios()\"><span class=\"nav-icon\">\u25C9</span><span>Radios</span></button>\n        <button [class.active]=\"view() === 'stats'\" (click)=\"openStatistics()\"><span class=\"nav-icon\">\u25A5</span><span>Estad\u00EDsticas</span></button>\n        <button [class.active]=\"view() === 'logs'\" (click)=\"openLogs()\"><span class=\"nav-icon\">\u2637</span><span>Logs de Alexa</span></button>\n        <button [class.active]=\"view() === 'queue'\" (click)=\"openQueue()\"><span class=\"nav-icon queue-icon\">\u224B</span><span>Cola de Alexa</span><span class=\"nav-count\">{{ pendingCount() }}</span></button>\n      </nav>\n      <div class=\"sidebar-device\">\n        <div class=\"device-orb\"><span></span></div>\n        <div><span class=\"device-title\">Alexa conectada</span><span class=\"device-subtitle\">Cola sincronizada</span></div>\n        <span class=\"online-dot\"></span>\n      </div>\n      <div class=\"sidebar-bottom\">\n        <div class=\"sidebar-user\"><span class=\"avatar\">{{ auth.email.charAt(0).toUpperCase() }}</span><span class=\"user-details\"><b>{{ auth.email }}</b><small>Cuenta personal</small></span><button class=\"more-button\" aria-label=\"Cerrar sesi\u00F3n\" title=\"Cerrar sesi\u00F3n\" (click)=\"signOut()\">\u00B7\u00B7\u00B7</button></div>\n        <div class=\"sidebar-version\">MI M\u00DASICA <span>\u2022</span> ALEXA</div>\n      </div>\n    </aside>\n\n    <main class=\"main-area\">\n      <header class=\"topbar\">\n        <div class=\"breadcrumbs\"><span>Ritmo Digital</span><span class=\"crumb-slash\">/</span><strong>{{ view() === 'home' ? 'Inicio' : view() === 'artists' ? 'Artistas' : view() === 'albums' || view() === 'album' ? '\u00C1lbumes' : view() === 'podcasts' || view() === 'podcast' ? 'Podcasts' : view() === 'podcast-latest' ? '\u00DAltimos episodios' : view() === 'radios' ? 'Radios' : view() === 'stats' ? 'Estad\u00EDsticas' : view() === 'logs' ? 'Logs de Alexa' : view() === 'queue' ? 'Cola de Alexa' : 'Buscar' }}</strong></div>\n        <div class=\"top-actions\"><span class=\"connection-label\"><i></i> Conectado</span><button class=\"icon-button refresh-button\" aria-label=\"Actualizar cola\" title=\"Actualizar cola\" (click)=\"loadDashboard()\" [disabled]=\"loadingQueue()\">\u21BB</button><button class=\"button sync-library-button\" [class.syncing]=\"syncingLibrary()\" (click)=\"syncLibrary()\" [disabled]=\"syncingLibrary()\" [attr.aria-label]=\"syncingLibrary() ? 'Sincronizando biblioteca' : 'Sincronizar biblioteca'\" title=\"Sincronizar biblioteca\"><span aria-hidden=\"true\">\u21BB</span><span class=\"sync-library-label\">{{ syncingLibrary() ? 'Sincronizando\u2026' : 'Sincronizar' }}</span></button><button class=\"button small-search\" (click)=\"openSearch()\"><span>\u2315</span> Buscar m\u00FAsica</button></div>\n      </header>\n\n      <div class=\"content-wrap\">\n        @if (error()) { <div class=\"global-error\" role=\"alert\"><span>!</span><span>{{ error() }}</span><button aria-label=\"Cerrar aviso\" (click)=\"error.set('')\">\u00D7</button></div> }\n        @if (notice()) { <div class=\"toast\" role=\"status\"><span>\u2713</span>{{ notice() }}</div> }\n\n        @if (view() === 'logs') {\n          <app-alexa-logs />\n        } @else if (view() === 'podcast-latest') {\n          <section class=\"catalog-view podcast-latest-view\">\n            <div class=\"page-heading latest-heading\"><div><p class=\"eyebrow\">PODCASTS \u00B7 NOVEDADES</p><h1>Lo \u00FAltimo <em>para escuchar.</em></h1><p>Los episodios m\u00E1s recientes de todos tus programas, en un solo lugar.</p></div><button class=\"button episode-queue\" (click)=\"openPodcasts()\">Mis programas \u2192</button></div>\n            <div class=\"latest-toolbar\"><div><span class=\"eyebrow\">RECI\u00C9N PUBLICADOS</span><h2>\u00DAltimos episodios</h2></div><button class=\"latest-filter\" [class.active]=\"latestUnheardOnly()\" [attr.aria-pressed]=\"latestUnheardOnly()\" (click)=\"latestUnheardOnly.set(!latestUnheardOnly()); latestLimit.set(30)\">\u25C9 Solo sin escuchar</button></div>\n            @if (!podcastLoading() && !latestEpisodes().length) { <div class=\"podcast-empty\"><span>\u25C9</span><strong>{{ podcasts().length ? 'No hay episodios para mostrar' : 'A\u00FAn no tienes programas' }}</strong><p>{{ podcasts().length ? 'Prueba a cambiar el filtro o vuelve m\u00E1s tarde.' : 'A\u00F1ade un podcast para descubrir sus \u00FAltimos episodios.' }}</p>@if (podcastHasMore()) { <button class=\"button episode-queue\" (click)=\"loadPodcastEpisodes(true)\">Buscar m\u00E1s episodios</button> } <button class=\"button episode-queue\" (click)=\"openPodcasts()\">Ver podcasts</button></div> }\n            @if (latestEpisodes().length) { <div class=\"latest-list\">@for (episode of latestEpisodes(); track episode.id) {\n              <article class=\"latest-episode\" [class.listened]=\"isListened(episode)\"><div class=\"latest-art\">@if (episode.artwork_url) { <img [src]=\"episode.artwork_url\" alt=\"\" loading=\"lazy\"> } @else { \u25C9 }</div><div class=\"latest-copy\"><span class=\"latest-show\">{{ podcastForEpisode(episode)?.title || 'Podcast' }}</span><strong>{{ episode.title }}</strong><span class=\"latest-meta\">{{ podcastDate(episode.published_at) }} @if (isListened(episode)) { <span class=\"listened-badge\">\u2713 Escuchado</span> }</span></div><div class=\"episode-actions\"><button class=\"button episode-play\" (click)=\"playPodcastInBrowser(episode)\" [disabled]=\"busy() || browserLoading()\">\u25B6 <span>Escuchar</span></button><button class=\"episode-icon-action\" (click)=\"queuePodcastEpisode(episode)\" [disabled]=\"busy()\" [attr.aria-label]=\"'A\u00F1adir ' + episode.title + ' a la cola'\" title=\"A\u00F1adir a la cola\">\uFF0B</button><button class=\"episode-status\" (click)=\"setEpisodeListened(+episode.id, !isListened(episode))\" [disabled]=\"updatingEpisode() !== null\" [attr.aria-label]=\"(isListened(episode) ? 'Marcar como no escuchado: ' : 'Marcar como escuchado: ') + episode.title\" [title]=\"isListened(episode) ? 'Marcar como no escuchado' : 'Marcar como escuchado'\">{{ isListened(episode) ? '\u2713' : '\u25CB' }}</button></div></article>\n            }</div>@if (podcastHasMore() && !podcastLoading()) { <button class=\"podcast-more\" (click)=\"loadPodcastEpisodes(true)\">Mostrar m\u00E1s episodios \u2193</button> } }\n            @if (podcastLoading()) { <div class=\"search-skeleton\" role=\"status\" aria-label=\"Cargando episodios\">@for (card of skeletonCards; track card) { <div class=\"search-skeleton-row\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line\"></span><span class=\"skeleton skeleton-button\"></span></div> }</div> }\n          </section>\n        } @else if (view() === 'podcasts') {\n          <section class=\"catalog-view podcast-view\">\n            <div class=\"podcast-hero\"><div><p class=\"eyebrow\">TU COLECCI\u00D3N \u00B7 PODCASTS</p><h1>Historias que <em>te acompa\u00F1an.</em></h1><p>Tus programas y episodios, listos para escucharlos aqu\u00ED o a\u00F1adirlos a la cola de Alexa.</p></div><div class=\"podcast-hero-icon\" aria-hidden=\"true\">\u25C9</div></div>\n            <form class=\"podcast-form\" (submit)=\"$event.preventDefault(); addPodcast()\"><div><label for=\"podcast-url\">A\u00F1ade un programa <small>Pega la direcci\u00F3n HTTPS de su feed RSS</small></label><div class=\"podcast-form-controls\"><input id=\"podcast-url\" type=\"url\" required placeholder=\"https://ejemplo.com/feed.xml\" [ngModel]=\"podcastUrl()\" (ngModelChange)=\"podcastUrl.set($event)\" name=\"podcastUrl\"><button class=\"button primary\" type=\"submit\" [disabled]=\"busy()\">\uFF0B A\u00F1adir podcast</button></div></div></form>\n            <div class=\"podcast-list-heading\"><div><p class=\"eyebrow\">TU BIBLIOTECA</p><h2>Programas</h2></div><div class=\"podcast-heading-actions\"><span>{{ podcasts().length }} en tu colecci\u00F3n</span><button class=\"podcast-latest-link\" (click)=\"openPodcastLatest()\">\u00DAltimos episodios \u2192</button></div></div>\n            @if (podcastLoading()) { <div class=\"album-grid skeleton-grid\" role=\"status\" aria-label=\"Cargando podcasts\">@for (card of skeletonCards; track card) { <article class=\"album-card skeleton-card\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line skeleton-title\"></span><span class=\"skeleton skeleton-line skeleton-meta\"></span><span class=\"skeleton skeleton-button\"></span></article> }</div> }\n            @else if (!podcasts().length) { <div class=\"podcast-empty\"><span>\u25C9</span><strong>Tu pr\u00F3xima historia empieza aqu\u00ED</strong><p>A\u00F1ade el feed RSS de un podcast para descubrir sus episodios.</p></div> }\n            @if (!podcastLoading() && podcasts().length) {\n              <div class=\"album-grid podcast-grid\" role=\"list\">\n                @for (podcast of podcasts(); track podcast.id) {\n                  <article class=\"album-card podcast-grid-card\" role=\"listitem\">\n                    <button class=\"album-cover podcast-cover\" (click)=\"togglePodcast(podcast)\" [attr.aria-label]=\"'Ver episodios de ' + podcast.title\">\n                      @if (podcast.artwork_url) { <img [src]=\"podcast.artwork_url\" alt=\"\" loading=\"lazy\"> } @else { <span aria-hidden=\"true\">\u25C9</span> }\n                    </button>\n                    <button class=\"album-title-link\" (click)=\"togglePodcast(podcast)\">{{ podcast.title }}</button>\n                    <span class=\"podcast-grid-meta\">{{ podcast.last_error ? 'No se pudo actualizar el feed.' : 'Actualizado: ' + (podcast.updated_at ? podcastDate(podcast.updated_at) : 'pendiente') }}</span>\n                    <button class=\"collection-view\" (click)=\"togglePodcast(podcast)\">Ver episodios <span>\u2192</span></button>\n                    <button class=\"text-button podcast-grid-delete\" (click)=\"deletePodcast(podcast)\" [disabled]=\"busy()\" [attr.aria-label]=\"'Eliminar ' + podcast.title\">Eliminar</button>\n                  </article>\n                }\n              </div>\n            }\n          </section>\n        } @else if (view() === 'podcast') {\n          <section class=\"catalog-view podcast-view\">\n            <button class=\"text-button\" (click)=\"openPodcasts()\">\u2190 Mis programas</button>\n            @if (podcastLoading() && !podcastEpisodes().length) { <div class=\"search-skeleton\" role=\"status\" aria-label=\"Cargando episodios\">@for (card of skeletonCards; track card) { <div class=\"search-skeleton-row\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line\"></span><span class=\"skeleton skeleton-button\"></span></div> }</div> }\n            @if (!podcastLoading() && !podcasts().length) { <p>No se encuentra este podcast.</p> }\n            @if (podcasts().length && (!podcastLoading() || podcastEpisodes().length)) {\n              @for (podcast of podcasts(); track podcast.id) {\n                @if (+podcast.id === selectedPodcast()) {\n                  <article class=\"podcast-card\"><div class=\"podcast-header\"><div class=\"podcast-art\">@if (podcast.artwork_url) { <img [src]=\"podcast.artwork_url\" alt=\"\"> } @else { \u25C9 }</div><div class=\"podcast-details\"><span class=\"eyebrow\">PODCAST</span><h1>{{ podcast.title }}</h1></div></div>\n                @if (true) { <div class=\"podcast-episodes\">@for (episode of podcastEpisodes(); track episode.id) { <div class=\"podcast-episode\"><div><strong>{{ episode.title }}</strong><p>{{ podcastDate(episode.published_at) }} @if (isListened(episode)) { <span class=\"listened-badge\">\u2713 Escuchado</span> }</p></div><button class=\"episode-status\" (click)=\"setEpisodeListened(+episode.id, !isListened(episode))\" [disabled]=\"updatingEpisode() !== null\" [attr.aria-label]=\"(isListened(episode) ? 'Marcar como no escuchado: ' : 'Marcar como escuchado: ') + episode.title\" [title]=\"isListened(episode) ? 'Marcar como no escuchado' : 'Marcar como escuchado'\">{{ isListened(episode) ? '\u2713' : '\u25CB' }}</button><button class=\"button episode-play\" (click)=\"playPodcastInBrowser(episode)\" [disabled]=\"busy() || browserLoading()\">\u25B6 Escuchar aqu\u00ED</button><button class=\"button episode-queue\" (click)=\"queuePodcastEpisode(episode)\" [disabled]=\"busy()\">\uFF0B A la cola</button></div> } @empty { <p class=\"podcast-no-episodes\">Este programa a\u00FAn no tiene episodios disponibles.</p> } @if (podcastHasMore() && !podcastLoading()) { <button class=\"podcast-more\" (click)=\"loadPodcastEpisodes(true)\">Mostrar m\u00E1s episodios \u2193</button> } @if (podcastLoading()) { <div class=\"search-skeleton\" role=\"status\" aria-label=\"Cargando episodios\">@for (card of skeletonCards; track card) { <div class=\"search-skeleton-row\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line\"></span><span class=\"skeleton skeleton-button\"></span></div> }</div> }</div> }\n                  </article>\n                }\n              }\n            }\n          </section>\n        } @else if (searching()) {\n          <section class=\"search-view\">\n            <div class=\"page-heading search-heading\">\n              <div><p class=\"eyebrow\">IBROADCAST \u00B7 TU BIBLIOTECA</p><h1>Encuentra tu <em>pr\u00F3xima canci\u00F3n.</em></h1><p>Busca por t\u00EDtulo, artista, \u00E1lbum o g\u00E9nero.</p></div>\n              <div class=\"heading-ornament\"><span>\u266B</span><i></i><b></b></div>\n            </div>\n            <div class=\"search-box\"><span class=\"search-glyph\">\u2315</span><input #searchInput autofocus type=\"search\" [ngModel]=\"query()\" (ngModelChange)=\"onQueryChange($event)\" (keydown.enter)=\"searchOnEnter($event)\" name=\"librarySearch\" placeholder=\"\u00BFQu\u00E9 te apetece escuchar?\" aria-label=\"Buscar en tu biblioteca\"><kbd>\u2318 K</kbd></div>\n            <div class=\"filter-row\" aria-label=\"Tipo de b\u00FAsqueda\">\n              <button [class.selected]=\"searchType() === 'all'\" (click)=\"setSearchType('all')\">Todo</button><button [class.selected]=\"searchType() === 'track'\" (click)=\"setSearchType('track')\">Canciones</button><button [class.selected]=\"searchType() === 'artist'\" (click)=\"setSearchType('artist')\">Artistas</button><button [class.selected]=\"searchType() === 'album'\" (click)=\"setSearchType('album')\">\u00C1lbumes</button><button [class.selected]=\"searchType() === 'playlist'\" (click)=\"setSearchType('playlist')\">Playlists</button><button [class.selected]=\"searchType() === 'genre'\" (click)=\"setSearchType('genre')\">G\u00E9neros</button>\n            </div>\n            @if (query().trim().length < 2) {\n              <div class=\"search-empty prompt-empty\"><div class=\"search-prompt-art\"><span>\u2315</span></div><h2>Tu biblioteca te espera.</h2><p>Escribe al menos dos letras para buscar.</p><div class=\"suggestion-chips\"><button (click)=\"onQueryChange('favoritas')\">favoritas</button><button (click)=\"onQueryChange('rock')\">rock</button><button (click)=\"onQueryChange('\u00FAltimos')\">\u00FAltimos</button></div></div>\n            } @else if (searchLoading() && !hasSearchResults()) {\n              <div class=\"search-skeleton\" role=\"status\" aria-label=\"Buscando en tu biblioteca\">@for (card of skeletonCards; track card) { <div class=\"search-skeleton-row\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line\"></span><span class=\"skeleton skeleton-button\"></span></div> }</div>\n            } @else if (!hasSearchResults()) {\n              <div class=\"search-empty\"><div class=\"empty-note\">\u266B</div><h2>No encontramos coincidencias.</h2><p>Prueba con otro t\u00EDtulo, artista o \u00E1lbum.</p></div>\n            } @else {\n              <div class=\"result-heading\"><div><span class=\"eyebrow\">RESULTADOS</span><h2>{{ searchTotal() }} {{ resultCountLabel() }}</h2></div>@if (searchTracks().length) { <button class=\"button add-all\" (click)=\"addTracks(searchTracks().map(track => track.id))\" [disabled]=\"busy()\"><span>\uFF0B</span> A\u00F1adir visibles a la cola</button> }</div>\n              @if (searchType() === 'artist' || searchType() === 'album' || searchType() === 'playlist' || searchType() === 'genre') {\n                <div class=\"result-list entity-list\" role=\"list\">\n                  @for (entity of searchEntities(); track entity.id ?? entity.name) {\n                    <article class=\"entity-row\" role=\"listitem\"><span class=\"entity-glyph\">@if (entity.artwork_url) { <img [src]=\"entity.artwork_url\" [alt]=\"entity.name\" loading=\"lazy\"> } @else { {{ searchType() === 'artist' ? '\u266B' : searchType() === 'album' ? '\u25C9' : searchType() === 'playlist' ? '\u224B' : '\u2727' }} }</span><div class=\"track-info\"><strong>{{ entity.name }}</strong><span>{{ entity.track_count ?? 0 }} {{ entity.track_count === 1 ? 'canci\u00F3n' : 'canciones' }}</span></div>@if (searchType() === 'artist' || searchType() === 'album') { <button class=\"entity-action\" (click)=\"playEntity(entity)\" [disabled]=\"busy()\" [attr.aria-label]=\"'Reproducir ' + entity.name + ' y sustituir toda la cola de Alexa'\" title=\"Sustituye toda la cola de Alexa\">\u25B6 <span>Reproducir \u00B7 sustituir cola</span></button><div class=\"random-flags\"><button (click)=\"toggleRandomPreference(searchType() === 'artist' ? 'artist' : 'album', entity.id, 'exclude_group_random')\" [class.flag-active]=\"isExcluded(searchType() === 'artist' ? 'artist' : 'album', entity.id, 'exclude_group_random')\" [attr.aria-pressed]=\"isExcluded(searchType() === 'artist' ? 'artist' : 'album', entity.id, 'exclude_group_random')\" title=\"No contar en Grupo aleatorio\">\uD83D\uDDD1 Excluir Grupo</button><button (click)=\"toggleRandomPreference(searchType() === 'artist' ? 'artist' : 'album', entity.id, 'exclude_random')\" [class.flag-active]=\"isExcluded(searchType() === 'artist' ? 'artist' : 'album', entity.id, 'exclude_random')\" [attr.aria-pressed]=\"isExcluded(searchType() === 'artist' ? 'artist' : 'album', entity.id, 'exclude_random')\" title=\"No contar en Aleatorio\">\uD83D\uDDD1 Excluir Aleatorio</button></div><div class=\"track-menu-wrap entity-menu-wrap\"><button class=\"track-menu-trigger\" [attr.aria-label]=\"'M\u00E1s opciones para ' + entity.name\" [attr.aria-expanded]=\"openActionMenuId() === entityMenuKey(searchType() === 'artist' ? 'artist' : 'album', entity.id)\" (click)=\"toggleActionMenu(entityMenuKey(searchType() === 'artist' ? 'artist' : 'album', entity.id))\" [disabled]=\"busy()\">\u2630</button>@if (openActionMenuId() === entityMenuKey(searchType() === 'artist' ? 'artist' : 'album', entity.id)) { <div class=\"track-menu\" role=\"menu\">@if (searchType() === 'artist') { <button role=\"menuitem\" (click)=\"addArtistNext(entity)\" [disabled]=\"busy()\">A\u00F1adir a continuaci\u00F3n</button><button role=\"menuitem\" (click)=\"addArtistLast(entity)\" [disabled]=\"busy()\">A\u00F1adir la \u00FAltima</button><button role=\"menuitem\" (click)=\"playArtist(entity)\" [disabled]=\"busy()\">Sustituir cola</button><button role=\"menuitem\" (click)=\"openAlbums(entity)\">Ver artista</button> } @else { <button role=\"menuitem\" (click)=\"addAlbumNext(entity)\" [disabled]=\"busy()\">A\u00F1adir a continuaci\u00F3n</button><button role=\"menuitem\" (click)=\"addAlbumLast(entity)\" [disabled]=\"busy()\">A\u00F1adir la \u00FAltima</button><button role=\"menuitem\" (click)=\"playAlbum(entity)\" [disabled]=\"busy()\">Sustituir cola</button><button role=\"menuitem\" (click)=\"openAlbum(entity)\">Ver disco</button> }<button role=\"menuitem\" (click)=\"toggleEntityRandom(searchType() === 'artist' ? 'artist' : 'album', entity, 'exclude_random')\">{{ isExcluded(searchType() === 'artist' ? 'artist' : 'album', entity.id, 'exclude_random') ? 'Incluir en aleatorio' : 'Excluir de aleatorio' }}</button><button role=\"menuitem\" (click)=\"toggleEntityRandom(searchType() === 'artist' ? 'artist' : 'album', entity, 'exclude_group_random')\">{{ isExcluded(searchType() === 'artist' ? 'artist' : 'album', entity.id, 'exclude_group_random') ? 'Incluir en grupo aleatorio' : 'Excluir de grupo aleatorio' }}</button></div> }</div> }@if (searchType() === 'artist') { <button class=\"entity-action secondary-entity-action\" (click)=\"openAlbums(entity)\" aria-label=\"Ver canciones de {{ entity.name }}\">Canciones <span>\u2192</span></button> } @else if (searchType() === 'album') { <button class=\"entity-action secondary-entity-action\" (click)=\"openAlbum(entity)\" aria-label=\"Ver canciones de {{ entity.name }}\">Ver \u00E1lbum <span>\u2192</span></button> }</article>\n                  }\n                </div>\n              } @else {\n                <div class=\"result-list\" role=\"list\">\n                  @for (track of searchTracks(); track track.id; let i = $index) {\n                    <article class=\"result-row\" role=\"listitem\">\n                      <span class=\"result-number\">{{ (i + 1).toString().padStart(2, '0') }}</span><div class=\"cover-art\" [class]=\"'cover-art ' + albumArt(track)\">@if (track.artwork_url) { <img [src]=\"track.artwork_url\" [alt]=\"'Car\u00E1tula de ' + track.album\" loading=\"lazy\"> } @else { <span>\u266B</span> }</div>\n                      <div class=\"track-info\"><strong>{{ track.title }}</strong><span>{{ track.artist || 'Artista desconocido' }}</span></div><span class=\"track-album\">{{ track.album || '\u2014' }}</span><span class=\"track-duration\">{{ duration(track.duration) }}</span>\n                      <div class=\"random-flags compact-random-flags\"><button (click)=\"toggleRandomPreference('track', track.id, 'exclude_group_random')\" [class.flag-active]=\"isExcluded('track', track.id, 'exclude_group_random')\" [attr.aria-pressed]=\"isExcluded('track', track.id, 'exclude_group_random')\" [attr.aria-label]=\"'No contar ' + track.title + ' en Grupo aleatorio'\" title=\"No contar en Grupo aleatorio\">\uD83D\uDDD1G</button><button (click)=\"toggleRandomPreference('track', track.id, 'exclude_random')\" [class.flag-active]=\"isExcluded('track', track.id, 'exclude_random')\" [attr.aria-pressed]=\"isExcluded('track', track.id, 'exclude_random')\" [attr.aria-label]=\"'No contar ' + track.title + ' en Aleatorio'\" title=\"No contar en Aleatorio\">\uD83D\uDDD1A</button></div><button class=\"add-track\" [attr.aria-label]=\"'A\u00F1adir ' + track.title + ' a Alexa'\" title=\"Reproducir en Alexa\" (click)=\"playTrack(track)\" [disabled]=\"busy()\">\u25B6</button>\n                      <div class=\"track-menu-wrap\"><button class=\"track-menu-trigger\" [attr.aria-label]=\"'M\u00E1s opciones para ' + track.title\" [attr.aria-expanded]=\"openActionMenuId() === 'track:' + track.id\" (click)=\"toggleActionMenu('track:' + track.id)\" [disabled]=\"busy()\">\u2630</button>@if (openActionMenuId() === 'track:' + track.id) { <div class=\"track-menu\" role=\"menu\"><button role=\"menuitem\" (click)=\"addTrackNext(track)\" [disabled]=\"busy()\">A\u00F1adir a continuaci\u00F3n</button><button role=\"menuitem\" (click)=\"addTrackLast(track)\" [disabled]=\"busy()\">A\u00F1adir la \u00FAltima</button><button role=\"menuitem\" (click)=\"replaceQueueWithTrack(track)\" [disabled]=\"busy()\">Sustituir cola</button>@if (track.artist_id) { <button role=\"menuitem\" (click)=\"openTrackArtist(track)\">Ver artista</button> }@if (track.album_id) { <button role=\"menuitem\" (click)=\"openTrackAlbum(track)\">Ver disco</button> }</div> }</div>\n                    </article>\n                  }\n                </div>\n              }\n              @if (searchLoading()) { <div class=\"search-skeleton\" role=\"status\" aria-label=\"Cargando m\u00E1s resultados\">@for (card of skeletonCards.slice(0, 3); track card) { <div class=\"search-skeleton-row\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line\"></span><span class=\"skeleton skeleton-button\"></span></div> }</div> }\n              @else if (searchOffset() < searchTotal()) { <button class=\"load-more\" (click)=\"search(true)\">Cargar m\u00E1s {{ resultCountLabel() }} <span>\u2193</span></button> }\n            }\n          </section>\n        } @else if (view() === 'artists') {\n          <section class=\"catalog-view\">\n            <div class=\"catalog-intro artist-catalog-intro\"><div><p class=\"eyebrow\">TU COLECCI\u00D3N \u00B7 ARTISTAS DE \u00C1LBUMES</p><h1>Artistas</h1><p>Explora las voces detr\u00E1s de tus \u00E1lbumes y reproduce su colecci\u00F3n completa en Alexa.</p></div><div class=\"catalog-count\"><span>RESULTADOS VISIBLES</span><strong>{{ artists().length }}</strong></div></div>\n            <div class=\"catalog-search\"><span>\u2315</span><input type=\"search\" [ngModel]=\"libraryQuery()\" (ngModelChange)=\"filterLibrary($event)\" (keydown.enter)=\"filterLibrary(libraryQuery(), true)\" placeholder=\"Buscar artistas\" aria-label=\"Buscar artistas\"></div>\n            @if (artistsLoading()) { <div class=\"artist-grid skeleton-grid\" role=\"status\" aria-label=\"Cargando artistas\">@for (card of skeletonCards; track card) { <article class=\"artist-card skeleton-card\"><span class=\"skeleton skeleton-circle\"></span><span class=\"skeleton skeleton-line skeleton-title\"></span><span class=\"skeleton skeleton-line skeleton-meta\"></span><span class=\"skeleton skeleton-button\"></span></article> }</div> }\n            @else if (!artists().length) { <div class=\"search-empty\"><h2>No hay artistas para mostrar.</h2><p>Prueba otra b\u00FAsqueda en tu biblioteca.</p></div> }\n            @else { <div class=\"artist-grid\" role=\"list\">@for (artist of artists(); track artist.id ?? artist.name) { <article class=\"artist-card\" role=\"listitem\"><div class=\"track-menu-wrap card-entity-menu\"><button class=\"track-menu-trigger\" [attr.aria-label]=\"'M\u00E1s opciones para ' + artist.name\" [attr.aria-expanded]=\"openActionMenuId() === entityMenuKey('artist', artist.id)\" (click)=\"toggleActionMenu(entityMenuKey('artist', artist.id))\" [disabled]=\"busy()\">\u2630</button>@if (openActionMenuId() === entityMenuKey('artist', artist.id)) { <div class=\"track-menu\" role=\"menu\"><button role=\"menuitem\" (click)=\"addArtistNext(artist)\" [disabled]=\"busy()\">A\u00F1adir a continuaci\u00F3n</button><button role=\"menuitem\" (click)=\"addArtistLast(artist)\" [disabled]=\"busy()\">A\u00F1adir la \u00FAltima</button><button role=\"menuitem\" (click)=\"playArtist(artist)\" [disabled]=\"busy()\">Sustituir cola</button><button role=\"menuitem\" (click)=\"openAlbums(artist)\">Ver artista</button><button role=\"menuitem\" (click)=\"toggleEntityRandom('artist', artist, 'exclude_random')\">{{ isExcluded('artist', artist.id, 'exclude_random') ? 'Incluir en aleatorio' : 'Excluir de aleatorio' }}</button><button role=\"menuitem\" (click)=\"toggleEntityRandom('artist', artist, 'exclude_group_random')\">{{ isExcluded('artist', artist.id, 'exclude_group_random') ? 'Incluir en grupo aleatorio' : 'Excluir de grupo aleatorio' }}</button></div> }</div><button class=\"artist-avatar\" [class]=\"'artist-avatar ' + entityArt(artist)\" (click)=\"openAlbums(artist)\" [attr.aria-label]=\"'Ver \u00E1lbumes de ' + artist.name\">@if (artist.artwork_url) { <img [src]=\"artist.artwork_url\" [alt]=\"artist.name\" loading=\"lazy\"> } @else { {{ artist.name.charAt(0).toUpperCase() }} }</button><button class=\"artist-name\" (click)=\"openAlbums(artist)\">{{ artist.name }}</button><span class=\"artist-meta\">{{ artist.track_count ?? 0 }} canciones de \u00E1lbumes</span><button class=\"collection-play\" (click)=\"playArtist(artist)\" [disabled]=\"busy()\" [attr.aria-label]=\"'Reproducir ' + artist.name + ' y sustituir toda la cola de Alexa'\">{{ busy() ? 'Preparando\u2026' : '\u25B6 Reproducir \u00B7 sustituir cola' }}</button><div class=\"random-flags card-random-flags\"><button (click)=\"toggleRandomPreference('artist', artist.id, 'exclude_group_random')\" [class.flag-active]=\"isExcluded('artist', artist.id, 'exclude_group_random')\" [attr.aria-pressed]=\"isExcluded('artist', artist.id, 'exclude_group_random')\" title=\"No contar en Grupo aleatorio\">\uD83D\uDDD1 Excluir Grupo</button><button (click)=\"toggleRandomPreference('artist', artist.id, 'exclude_random')\" [class.flag-active]=\"isExcluded('artist', artist.id, 'exclude_random')\" [attr.aria-pressed]=\"isExcluded('artist', artist.id, 'exclude_random')\" title=\"No contar en Aleatorio\">\uD83D\uDDD1 Excluir Aleatorio</button></div></article> }</div> }\n          </section>\n        } @else if (view() === 'albums') {\n          <section class=\"catalog-view\">\n            @if (selectedArtist()) { <div class=\"artist-spotlight\"><div class=\"spotlight-art\" [class]=\"'spotlight-art ' + entityArt(selectedArtist()!)\">@if (selectedArtist()!.artwork_url) { <img [src]=\"selectedArtist()!.artwork_url\" [alt]=\"selectedArtist()!.name\" loading=\"lazy\"> } @else { <span>{{ selectedArtist()!.name.charAt(0).toUpperCase() }}</span> }</div><div class=\"spotlight-copy\"><p class=\"eyebrow\">ARTISTA DE \u00C1LBUMES</p><h1>{{ selectedArtist()!.name }}</h1><p>{{ selectedArtist()!.track_count ?? 0 }} canciones \u00B7 {{ albums().length }} \u00E1lbumes en tu biblioteca</p><div class=\"spotlight-actions\"><button class=\"button primary\" (click)=\"playArtist(selectedArtist()!)\" [disabled]=\"busy()\">\u25B6 Reproducir y sustituir cola</button><button class=\"button secondary\" (click)=\"openArtists()\">\u2190 Todos los artistas</button></div></div><div class=\"spotlight-orbit\" aria-hidden=\"true\">\u266B</div></div> }\n            @else { <div class=\"catalog-intro album-catalog-intro\"><div><p class=\"eyebrow\">TU COLECCI\u00D3N \u00B7 DISCOS COMPLETOS</p><h1>\u00C1lbumes</h1><p>Recorre tus discos y reemplaza la cola de Alexa con el \u00E1lbum que te apetezca.</p></div><div class=\"catalog-count\"><span>RESULTADOS VISIBLES</span><strong>{{ albums().length }}</strong></div></div> }\n            <div class=\"catalog-search\"><span>\u2315</span><input type=\"search\" [ngModel]=\"libraryQuery()\" (ngModelChange)=\"filterLibrary($event)\" (keydown.enter)=\"filterLibrary(libraryQuery(), true)\" placeholder=\"Buscar \u00E1lbumes\" aria-label=\"Buscar \u00E1lbumes\"></div>\n            @if (albumsLoading()) { <div class=\"album-grid skeleton-grid\" role=\"status\" aria-label=\"Cargando \u00E1lbumes\">@for (card of skeletonCards; track card) { <article class=\"album-card skeleton-card\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line skeleton-title\"></span><span class=\"skeleton skeleton-line skeleton-meta\"></span><span class=\"skeleton skeleton-button\"></span></article> }</div> }\n            @else if (!albums().length) { <div class=\"search-empty\"><h2>No hay \u00E1lbumes para mostrar.</h2><p>Prueba otra b\u00FAsqueda en tu biblioteca.</p></div> }\n            @else { <div class=\"album-grid\" role=\"list\">@for (album of albums(); track album.id ?? album.name) { <article class=\"album-card\" role=\"listitem\"><div class=\"track-menu-wrap card-entity-menu\"><button class=\"track-menu-trigger\" [attr.aria-label]=\"'M\u00E1s opciones para ' + album.name\" [attr.aria-expanded]=\"openActionMenuId() === entityMenuKey('album', album.id)\" (click)=\"toggleActionMenu(entityMenuKey('album', album.id))\" [disabled]=\"busy()\">\u2630</button>@if (openActionMenuId() === entityMenuKey('album', album.id)) { <div class=\"track-menu\" role=\"menu\"><button role=\"menuitem\" (click)=\"addAlbumNext(album)\" [disabled]=\"busy()\">A\u00F1adir a continuaci\u00F3n</button><button role=\"menuitem\" (click)=\"addAlbumLast(album)\" [disabled]=\"busy()\">A\u00F1adir la \u00FAltima</button><button role=\"menuitem\" (click)=\"playAlbum(album)\" [disabled]=\"busy()\">Sustituir cola</button><button role=\"menuitem\" (click)=\"openAlbum(album)\">Ver disco</button><button role=\"menuitem\" (click)=\"toggleEntityRandom('album', album, 'exclude_random')\">{{ isExcluded('album', album.id, 'exclude_random') ? 'Incluir en aleatorio' : 'Excluir de aleatorio' }}</button><button role=\"menuitem\" (click)=\"toggleEntityRandom('album', album, 'exclude_group_random')\">{{ isExcluded('album', album.id, 'exclude_group_random') ? 'Incluir en grupo aleatorio' : 'Excluir de grupo aleatorio' }}</button></div> }</div><button class=\"album-cover\" [class]=\"'album-cover ' + entityArt(album)\" (click)=\"openAlbum(album)\" [attr.aria-label]=\"'Ver canciones de ' + album.name\">@if (album.artwork_url) { <img [src]=\"album.artwork_url\" [alt]=\"'Car\u00E1tula de ' + album.name\" loading=\"lazy\"> } @else { <span>{{ album.name.charAt(0).toUpperCase() }}</span> }</button><button class=\"album-title-link\" (click)=\"openAlbum(album)\">{{ album.name }}</button><span>{{ album.artist || 'Artista desconocido' }}@if (album.year) { \u00B7 {{ album.year }} }</span><small>{{ album.track_count ?? 0 }} canciones</small><button class=\"collection-view\" (click)=\"openAlbum(album)\">Ver canciones <span>\u2192</span></button><button class=\"collection-play\" (click)=\"playAlbum(album)\" [disabled]=\"busy()\" [attr.aria-label]=\"'Reproducir ' + album.name + ' y sustituir toda la cola de Alexa'\">{{ busy() ? 'Preparando\u2026' : '\u25B6 Reproducir \u00B7 sustituir cola' }}</button><div class=\"random-flags\"><button (click)=\"toggleRandomPreference('album', album.id, 'exclude_group_random')\" [class.flag-active]=\"isExcluded('album', album.id, 'exclude_group_random')\" [attr.aria-pressed]=\"isExcluded('album', album.id, 'exclude_group_random')\" title=\"No contar en Grupo aleatorio\">\uD83D\uDDD1 Excluir Grupo</button><button (click)=\"toggleRandomPreference('album', album.id, 'exclude_random')\" [class.flag-active]=\"isExcluded('album', album.id, 'exclude_random')\" [attr.aria-pressed]=\"isExcluded('album', album.id, 'exclude_random')\" title=\"No contar en Aleatorio\">\uD83D\uDDD1 Excluir Aleatorio</button></div></article> }</div> }\n            @if (selectedArtist()) {\n              <section class=\"collection-tracks-section\">\n                <div class=\"home-section-head\"><div><p class=\"eyebrow\">EN SU DISCOGRAF\u00CDA</p><h2>Canciones de {{ selectedArtist()!.name }}</h2></div>@if (artistTracks().length > 5) { <button (click)=\"toggleAllArtistTracks()\">{{ showAllArtistTracks() ? 'Ver menos' : 'Ver todo' }} <span>\u2192</span></button> }</div>\n                @if (collectionTracksLoading() && !artistTracks().length) { <div class=\"search-skeleton\" role=\"status\" aria-label=\"Cargando canciones\">@for (card of skeletonCards; track card) { <div class=\"search-skeleton-row\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line\"></span><span class=\"skeleton skeleton-button\"></span></div> }</div> }\n                @else if (!artistTracks().length) { <p class=\"collection-loading\">No encontramos canciones para este artista.</p> }\n                @else { <div class=\"result-list collection-track-list\" role=\"list\">@for (track of (showAllArtistTracks() ? artistTracks() : artistTracks().slice(0, 5)); track track.id; let i = $index) { <article class=\"result-row\" role=\"listitem\"><span class=\"result-number\">{{ (i + 1).toString().padStart(2, '0') }}</span><div class=\"cover-art\" [class]=\"'cover-art ' + albumArt(track)\">@if (track.artwork_url) { <img [src]=\"track.artwork_url\" [alt]=\"'Car\u00E1tula de ' + track.album\" loading=\"lazy\"> } @else { <span>\u266B</span> }</div><div class=\"track-info\"><strong>{{ track.title }}</strong><span>{{ track.album || selectedArtist()!.name }}</span></div><span class=\"track-duration\">{{ duration(track.duration) }}</span><button class=\"track-add-button\" (click)=\"addTrack(track)\" [disabled]=\"busy()\" [attr.aria-label]=\"'A\u00F1adir ' + track.title + ' a la cola'\">\uFF0B</button><div class=\"track-menu-wrap\"><button class=\"track-menu-trigger\" [attr.aria-label]=\"'M\u00E1s opciones para ' + track.title\" [attr.aria-expanded]=\"openActionMenuId() === 'track:' + track.id\" (click)=\"toggleActionMenu('track:' + track.id)\" [disabled]=\"busy()\">\u2630</button>@if (openActionMenuId() === 'track:' + track.id) { <div class=\"track-menu\" role=\"menu\"><button role=\"menuitem\" (click)=\"addTrackNext(track)\" [disabled]=\"busy()\">A\u00F1adir a continuaci\u00F3n</button><button role=\"menuitem\" (click)=\"addTrackLast(track)\" [disabled]=\"busy()\">A\u00F1adir la \u00FAltima</button><button role=\"menuitem\" (click)=\"replaceQueueWithTrack(track)\" [disabled]=\"busy()\">Sustituir cola</button>@if (track.artist_id) { <button role=\"menuitem\" (click)=\"openTrackArtist(track)\">Ver artista</button> }@if (track.album_id) { <button role=\"menuitem\" (click)=\"openTrackAlbum(track)\">Ver disco</button> }</div> }</div></article> }</div> }\n              </section>\n            }\n          </section>\n        } @else if (view() === 'album') {\n          <section class=\"catalog-view album-detail-view\">\n            @if (selectedAlbum()) {\n              <button class=\"text-button collection-back\" (click)=\"backToAlbums()\">\u2190 Volver a {{ selectedArtist() ? 'los \u00E1lbumes de ' + selectedArtist()!.name : '\u00E1lbumes' }}</button>\n              <div class=\"artist-spotlight album-spotlight\"><div class=\"spotlight-art\" [class]=\"'spotlight-art ' + entityArt(selectedAlbum()!)\">@if (selectedAlbum()!.artwork_url) { <img [src]=\"selectedAlbum()!.artwork_url\" [alt]=\"'Car\u00E1tula de ' + selectedAlbum()!.name\" loading=\"lazy\"> } @else { <span>{{ selectedAlbum()!.name.charAt(0).toUpperCase() }}</span> }</div><div class=\"spotlight-copy\"><p class=\"eyebrow\">\u00C1LBUM \u00B7 {{ selectedAlbum()!.year || 'IBROADCAST' }}</p><h1>{{ selectedAlbum()!.name }}</h1><p>{{ selectedAlbum()!.artist || 'Artista desconocido' }} \u00B7 {{ albumTracks().length || selectedAlbum()!.track_count || 0 }} canciones</p><div class=\"spotlight-actions\"><button class=\"button primary\" (click)=\"playAlbum(selectedAlbum()!)\" [disabled]=\"busy()\">\u25B6 Reproducir y sustituir cola</button><button class=\"button secondary\" (click)=\"addAlbumTracks(selectedAlbum()!)\" [disabled]=\"busy()\">\uFF0B A\u00F1adir \u00E1lbum a la cola</button></div></div></div>\n              @if (collectionTracksLoading() && !albumTracks().length) { <div class=\"search-skeleton\" role=\"status\" aria-label=\"Cargando canciones\">@for (card of skeletonCards; track card) { <div class=\"search-skeleton-row\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line\"></span><span class=\"skeleton skeleton-button\"></span></div> }</div> }\n              @else if (!albumTracks().length) { <div class=\"search-empty\"><h2>No encontramos canciones en este \u00E1lbum.</h2></div> }\n              @else { <div class=\"result-list collection-track-list\" role=\"list\">@for (track of albumTracks(); track track.id; let i = $index) { <article class=\"result-row\" role=\"listitem\"><span class=\"result-number\">{{ (i + 1).toString().padStart(2, '0') }}</span><div class=\"cover-art\" [class]=\"'cover-art ' + albumArt(track)\">@if (track.artwork_url) { <img [src]=\"track.artwork_url\" [alt]=\"'Car\u00E1tula de ' + track.album\" loading=\"lazy\"> } @else { <span>\u266B</span> }</div><div class=\"track-info\"><strong>{{ track.title }}</strong><span>{{ track.artist || selectedAlbum()!.artist || 'Artista desconocido' }}</span></div><span class=\"track-duration\">{{ duration(track.duration) }}</span><button class=\"track-add-button\" (click)=\"addTrack(track)\" [disabled]=\"busy()\" [attr.aria-label]=\"'A\u00F1adir ' + track.title + ' a la cola'\">\uFF0B</button><div class=\"track-menu-wrap\"><button class=\"track-menu-trigger\" [attr.aria-label]=\"'M\u00E1s opciones para ' + track.title\" [attr.aria-expanded]=\"openActionMenuId() === 'track:' + track.id\" (click)=\"toggleActionMenu('track:' + track.id)\" [disabled]=\"busy()\">\u2630</button>@if (openActionMenuId() === 'track:' + track.id) { <div class=\"track-menu\" role=\"menu\"><button role=\"menuitem\" (click)=\"addTrackNext(track)\" [disabled]=\"busy()\">A\u00F1adir a continuaci\u00F3n</button><button role=\"menuitem\" (click)=\"addTrackLast(track)\" [disabled]=\"busy()\">A\u00F1adir la \u00FAltima</button><button role=\"menuitem\" (click)=\"replaceQueueWithTrack(track)\" [disabled]=\"busy()\">Sustituir cola</button>@if (track.artist_id) { <button role=\"menuitem\" (click)=\"openTrackArtist(track)\">Ver artista</button> }@if (track.album_id) { <button role=\"menuitem\" (click)=\"openTrackAlbum(track)\">Ver disco</button> }</div> }</div></article> }</div> }\n            }\n          </section>\n        } @else if (view() === 'radios') {\n          <section class=\"catalog-view radios-view\">\n            <div class=\"page-heading\"><div><p class=\"eyebrow\">ALEXA \u00B7 TUS SELECCIONES</p><h1>Radios</h1><p>Crea una radio con varios artistas. Alexa mezclar\u00E1 sus canciones cuando la reproduzcas.</p></div></div>\n            <div class=\"radio-layout\">\n              <section class=\"radio-editor\"><div class=\"radio-editor-head\"><div><span class=\"eyebrow\">{{ editingRadioId() ? 'EDITAR RADIO' : 'NUEVA RADIO' }}</span><h2>{{ editingRadioId() ? 'Ajusta tu selecci\u00F3n' : 'Elige a qui\u00E9n escuchar' }}</h2></div><button class=\"text-button\" (click)=\"startNewRadio()\">Nueva</button></div>\n                <label class=\"radio-name-field\">Nombre de la radio<input type=\"text\" maxlength=\"80\" [ngModel]=\"radioName()\" (ngModelChange)=\"radioName.set($event)\" placeholder=\"Por ejemplo, Indie para trabajar\"></label>\n                <div class=\"catalog-search\"><span>\u2315</span><input type=\"search\" [ngModel]=\"radioSearch()\" (ngModelChange)=\"filterRadioArtists($event)\" (keydown.enter)=\"searchRadioArtistsOnEnter($event)\" placeholder=\"Buscar artistas para a\u00F1adir\" aria-label=\"Buscar artistas para la radio\"></div>\n                <div class=\"radio-artist-list\">@if (artistsLoading()) { @for (card of skeletonCards; track card) { <div class=\"radio-skeleton-row\"><span class=\"skeleton skeleton-check\"></span><span class=\"skeleton skeleton-line\"></span></div> } } @else { @for (artist of artists(); track artist.id ?? artist.name) { <button class=\"radio-artist-choice\" [class.selected]=\"selectedRadioArtists().includes(artist.id ?? '')\" (click)=\"toggleRadioArtist(artist.id)\"><span class=\"radio-check\">{{ selectedRadioArtists().includes(artist.id ?? '') ? '\u2713' : '+' }}</span><span>{{ artist.name }}</span><small>{{ artist.track_count ?? 0 }} canciones</small></button> } }</div>\n                <div class=\"radio-editor-footer\"><span>{{ selectedRadioArtists().length }} artistas</span><button class=\"button primary\" (click)=\"saveRadio()\" [disabled]=\"savingRadio()\">{{ savingRadio() ? 'Guardando\u2026' : editingRadioId() ? 'Guardar cambios' : 'Crear radio' }}</button></div>\n              </section>\n              <section class=\"saved-radios\"><div class=\"radio-editor-head\"><div><span class=\"eyebrow\">TU COLECCI\u00D3N</span><h2>Radios guardadas</h2></div></div>\n                @if (radiosLoading()) { <div class=\"radio-skeleton-list\" role=\"status\" aria-label=\"Cargando radios\">@for (card of skeletonCards; track card) { <div class=\"radio-skeleton-saved\"><span class=\"skeleton skeleton-circle\"></span><span class=\"skeleton skeleton-line\"></span><span class=\"skeleton skeleton-button\"></span></div> }</div> }\n                @else if (!radios().length) { <div class=\"search-empty\"><h2>A\u00FAn no tienes radios.</h2><p>Selecciona artistas para crear la primera.</p></div> }\n                @else { @for (radio of radios(); track radio.id) { <article class=\"saved-radio\"><span class=\"saved-radio-icon\">\u25C9</span><div><strong>{{ radio.name }}</strong><small>{{ radio.artist_ids.length }} {{ radio.artist_ids.length === 1 ? 'artista' : 'artistas' }}</small></div><button class=\"entity-action radio-play\" (click)=\"playRadio(radio)\" [disabled]=\"busy()\" [attr.aria-label]=\"'Reproducir ' + radio.name + ' y sustituir toda la cola de Alexa'\" title=\"Sustituye toda la cola de Alexa\">\u25B6 <span>{{ busy() ? 'Preparando\u2026' : 'Sustituir cola' }}</span></button><button class=\"radio-edit\" (click)=\"editRadio(radio)\" aria-label=\"Editar radio {{ radio.name }}\">\u270E</button><button class=\"radio-edit\" (click)=\"deleteRadio(radio)\" [disabled]=\"busy()\" aria-label=\"Eliminar radio {{ radio.name }}\">\u00D7</button></article> } }\n              </section>\n            </div>\n          </section>\n        } @else if (view() === 'stats') {\n          <section class=\"stats-view\">\n            <div class=\"stats-hero\"><div><p class=\"eyebrow\">ALEXA \u00B7 TU ACTIVIDAD</p><h1>Lo que has<br><em>escuchado.</em></h1><p>Reproducciones completadas, canciones que has saltado y los artistas de \u00E1lbumes que m\u00E1s has escuchado.</p></div><div class=\"stats-hero-art\" aria-hidden=\"true\"><div class=\"stats-disc\"><span>RD</span></div><i>\u266B</i><b>\u266A</b></div><button class=\"stats-refresh\" (click)=\"openStatistics()\" [disabled]=\"statisticsLoading()\" aria-label=\"Actualizar estad\u00EDsticas\" title=\"Actualizar estad\u00EDsticas\">{{ statisticsLoading() ? '\u2026' : '\u21BB' }}</button></div>\n            @if (statisticsLoading() && !statistics()) {\n              <div class=\"stats-kpis stats-skeleton\" role=\"status\" aria-label=\"Calculando estad\u00EDsticas\">@for (card of skeletonCards.slice(0, 4); track card) { <article class=\"stats-kpi\"><span class=\"skeleton skeleton-line skeleton-meta\"></span><span class=\"skeleton skeleton-line skeleton-title\"></span><span class=\"skeleton skeleton-line skeleton-meta\"></span></article> }</div>\n              <div class=\"stats-panels stats-skeleton-panels\" aria-hidden=\"true\">@for (card of skeletonCards.slice(0, 4); track card) { <section class=\"stats-panel\"><span class=\"skeleton skeleton-line skeleton-meta\"></span><span class=\"skeleton skeleton-line skeleton-title\"></span><span class=\"skeleton skeleton-line\"></span><span class=\"skeleton skeleton-line\"></span></section> }</div>\n            }\n            @else if (statistics(); as stats) {\n              <div class=\"stats-kpis\"><article class=\"stats-kpi\"><span>ESCUCHADAS</span><strong>{{ stats.totals.finished.toLocaleString('es-ES') }}</strong><small>reproducciones completadas</small></article><article class=\"stats-kpi ignored-kpi\"><span>IGNORADAS</span><strong>{{ stats.totals.ignored.toLocaleString('es-ES') }}</strong><small>canciones saltadas en Alexa</small></article><article class=\"stats-kpi\"><span>CANCIONES DISTINTAS</span><strong>{{ stats.totals.unique_tracks.toLocaleString('es-ES') }}</strong><small>con actividad registrada</small></article><article class=\"stats-kpi accent-kpi\"><span>TIEMPO ESCUCHADO</span><strong>{{ formatListeningTime(stats.totals.listening_seconds) }}</strong><small>incluye el tiempo antes de saltar</small></article></div>\n              <div class=\"stats-panels\">\n                <section class=\"stats-panel stats-chart-panel listening-timeline\"><div class=\"stats-panel-head\"><div><p class=\"eyebrow\">\u00DALTIMOS 12 MESES</p><h2>Tu actividad en Alexa</h2></div><span><i class=\"legend-played\"></i> Escuchadas <i class=\"legend-ignored\"></i> Saltadas</span></div>@if (stats.totals.finished || stats.totals.ignored) { <div class=\"listening-chart\">@for (month of stats.timeline; track month.month) { <div class=\"listening-month\"><div class=\"listening-bars\"><i class=\"listened-bar\" [style.height.%]=\"statsShare(month.finished, maxTimelineCount(stats))\" [title]=\"month.finished + ' escuchadas'\"></i><i class=\"ignored-bar\" [style.height.%]=\"statsShare(month.ignored, maxTimelineCount(stats))\" [title]=\"month.ignored + ' saltadas'\"></i></div><small>{{ formatStatsMonth(month.month) }}</small></div> }</div> } @else { <p class=\"stats-empty\">Todav\u00EDa no hay reproducciones ni canciones saltadas registradas.</p> }</section>\n                <section class=\"stats-panel stats-ranking\">\n                  <div class=\"stats-panel-head\"><div><p class=\"eyebrow\">TUS FAVORITOS</p><h2>Artistas de \u00E1lbumes</h2></div><span>por escuchas completadas</span></div>\n                  @if (stats.top_artists.length) {\n                    <div class=\"stats-rank-list\">\n                      @for (artist of stats.top_artists; track artist.id; let i = $index) {\n                        <article class=\"stats-rank-row\"><span class=\"stats-rank-number\">{{ (i + 1).toString().padStart(2, '0') }}</span><span class=\"stats-rank-art artist-rank-art\">@if (artist.artwork_url) { <img [src]=\"artist.artwork_url\" [alt]=\"artist.name\" loading=\"lazy\"> } @else { {{ artist.name.charAt(0).toUpperCase() }} }</span><div class=\"stats-rank-info\"><strong>{{ artist.name }}</strong><span>{{ artist.play_count }} escuchas</span><i><b [style.width.%]=\"statsShare(artist.play_count, stats.top_artists[0].play_count)\"></b></i></div></article>\n                      }\n                    </div>\n                  } @else { <p class=\"stats-empty\">A\u00FAn no hay canciones completadas para crear este ranking.</p> }\n                </section>\n                <section class=\"stats-panel stats-ranking\">\n                  <div class=\"stats-panel-head\"><div><p class=\"eyebrow\">DISCOS M\u00C1S ESCUCHADOS</p><h2>\u00C1lbumes favoritos</h2></div><span>por escuchas completadas</span></div>\n                  @if (stats.top_albums.length) {\n                    <div class=\"stats-rank-list\">\n                      @for (album of stats.top_albums; track album.id; let i = $index) {\n                        <article class=\"stats-rank-row\"><span class=\"stats-rank-number\">{{ (i + 1).toString().padStart(2, '0') }}</span><span class=\"stats-rank-art album-rank-art\">@if (album.artwork_url) { <img [src]=\"album.artwork_url\" [alt]=\"album.name\" loading=\"lazy\"> } @else { {{ album.name.charAt(0).toUpperCase() }} }</span><div class=\"stats-rank-info\"><strong>{{ album.name }}</strong><span>{{ album.artist }} \u00B7 {{ album.play_count }} escuchas</span><i><b [style.width.%]=\"statsShare(album.play_count, stats.top_albums[0].play_count)\"></b></i></div></article>\n                      }\n                    </div>\n                  } @else { <p class=\"stats-empty\">A\u00FAn no hay \u00E1lbumes escuchados por completo.</p> }\n                </section>\n                <section class=\"stats-panel stats-ranking\">\n                  <div class=\"stats-panel-head\"><div><p class=\"eyebrow\">EN BUCLE</p><h2>Canciones m\u00E1s escuchadas</h2></div><span>reproducciones completadas</span></div>\n                  @if (stats.top_tracks.length) { <div class=\"stats-rank-list\">@for (track of stats.top_tracks; track track.id; let i = $index) { <article class=\"stats-rank-row\"><span class=\"stats-rank-number\">{{ (i + 1).toString().padStart(2, '0') }}</span><span class=\"stats-rank-art album-rank-art\">@if (track.artwork_url) { <img [src]=\"track.artwork_url\" [alt]=\"track.album || track.title\" loading=\"lazy\"> } @else { \u266B }</span><div class=\"stats-rank-info\"><strong>{{ track.title }}</strong><span>{{ track.artist || track.album }} \u00B7 {{ track.play_count }} escuchas</span></div></article> }</div> } @else { <p class=\"stats-empty\">A\u00FAn no hay canciones completadas.</p> }\n                </section>\n                <section class=\"stats-panel stats-ranking\">\n                  <div class=\"stats-panel-head\"><div><p class=\"eyebrow\">LAS QUE HAS PASADO</p><h2>Canciones ignoradas</h2></div><span>saltos en Alexa</span></div>\n                  @if (stats.ignored_tracks.length) { <div class=\"stats-rank-list\">@for (track of stats.ignored_tracks; track track.id; let i = $index) { <article class=\"stats-rank-row\"><span class=\"stats-rank-number\">{{ (i + 1).toString().padStart(2, '0') }}</span><span class=\"stats-rank-art album-rank-art\">@if (track.artwork_url) { <img [src]=\"track.artwork_url\" [alt]=\"track.album || track.title\" loading=\"lazy\"> } @else { \u266B }</span><div class=\"stats-rank-info\"><strong>{{ track.title }}</strong><span>{{ track.artist || track.album }} \u00B7 {{ track.ignore_count }} {{ track.ignore_count === 1 ? 'salto' : 'saltos' }}</span></div></article> }</div> } @else { <p class=\"stats-empty\">No hay canciones saltadas registradas.</p> }\n                </section>\n                <section class=\"stats-panel stats-ranking recent-panel\">\n                  <div class=\"stats-panel-head\"><div><p class=\"eyebrow\">LO \u00DALTIMO</p><h2>Actividad reciente</h2></div><span>{{ stats.recent.length }} eventos</span></div>\n                  @if (stats.recent.length) { <div class=\"stats-rank-list\">@for (event of stats.recent; track event.track_id + event.event_at) { <article class=\"stats-rank-row\"><span class=\"recent-status\" [class.recent-ignored]=\"event.outcome === 'skipped'\">{{ event.outcome === 'finished' ? '\u2713' : '\u21B7' }}</span><span class=\"stats-rank-art album-rank-art\">@if (event.artwork_url) { <img [src]=\"event.artwork_url\" [alt]=\"event.album || event.title\" loading=\"lazy\"> } @else { \u266B }</span><div class=\"stats-rank-info\"><strong>{{ event.title }}</strong><span>{{ event.artist || event.album }} \u00B7 {{ event.outcome === 'finished' ? 'Escuchada' : 'Saltada' }} \u00B7 {{ formatStatsDate(event.event_at) }}</span></div></article> }</div> } @else { <p class=\"stats-empty\">Tu actividad de Alexa aparecer\u00E1 aqu\u00ED.</p> }\n                </section>\n              </div>\n            } @else if (!statisticsLoading()) { <div class=\"stats-load-error\"><p>No se han podido cargar las estad\u00EDsticas.</p><button class=\"button secondary\" (click)=\"openStatistics()\">Reintentar</button></div> }\n          </section>\n        } @else if (view() === 'queue') {\n          <section class=\"queue-view\">\n            <div class=\"page-heading queue-heading\">\n              <div><p class=\"eyebrow\">TU M\u00DASICA \u00B7 EN DIRECTO</p><h1>La cola <em>suena as\u00ED.</em></h1><p>Organiza lo que Alexa reproducir\u00E1 a continuaci\u00F3n.</p></div>\n              <div class=\"queue-heading-actions\"><button class=\"button add-music\" (click)=\"openSearch()\"><span>\uFF0B</span> A\u00F1adir m\u00FAsica</button><button class=\"icon-button more-queue\" aria-label=\"Vaciar cola pendiente\" title=\"Vaciar cola pendiente\" (click)=\"clearPending()\" [disabled]=\"pendingCount() === 0 || busy()\">\u00B7\u00B7\u00B7</button></div>\n            </div>\n\n            @if (loadingQueue() && !queue().length) {\n              <div class=\"queue-skeleton\" role=\"status\" aria-label=\"Sincronizando la cola\">@for (card of skeletonCards; track card) { <div class=\"queue-skeleton-row\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line\"></span><span class=\"skeleton skeleton-button\"></span></div> }</div>\n            } @else if (!queue().length) {\n              <div class=\"queue-empty\"><div class=\"empty-record\"><div><span class=\"brand-mark\"><span></span><span></span><span></span></span></div></div><p class=\"eyebrow\">UNA P\u00C1GINA EN BLANCO</p><h2>\u00BFQu\u00E9 te apetece escuchar?</h2><p>Busca en tu biblioteca y a\u00F1ade canciones.<br>Alexa las tendr\u00E1 preparadas cuando abras la skill.</p><button class=\"button primary\" (click)=\"openSearch()\">Explorar mi m\u00FAsica <span>\u2192</span></button></div>\n            } @else {\n              @if (nowPlaying(); as track) {\n                <article class=\"now-playing\"><div class=\"playing-cover\" [class]=\"'playing-cover ' + albumArt(track)\">@if (track.artwork_url) { <img [src]=\"track.artwork_url\" [alt]=\"'Car\u00E1tula de ' + track.album\" loading=\"lazy\"> } @else { <span>\u266B</span> }<div class=\"playing-bars\"><i></i><i></i><i></i><i></i></div></div><div class=\"playing-info\"><span class=\"eyebrow\"><i class=\"sound-dot\"></i> SONANDO AHORA</span><strong>{{ track.title }}</strong><span>{{ track.artist || 'Artista desconocido' }}@if (track.album) { <b>\u00B7</b> {{ track.album }} }</span></div><button class=\"button episode-play\" (click)=\"playInBrowser(track)\" [disabled]=\"browserLoading()\">\u25B6 Escuchar aqu\u00ED</button><span class=\"now-playing-duration\">{{ duration(track.duration) }}</span></article>\n              }\n              <div class=\"queue-section-head\"><div><span class=\"eyebrow\">LA COLA</span><h2>{{ pendingCount() }} {{ pendingCount() === 1 ? 'canci\u00F3n' : 'canciones' }} a continuaci\u00F3n</h2></div>@if (pendingCount() > 0) { <button class=\"clear-button\" (click)=\"clearPending()\" [disabled]=\"busy()\">Vaciar cola</button> }</div>\n              @if (!editableQueue().length) {\n                <div class=\"queue-tail-empty\"><span>\u2726</span><div><strong>No hay canciones pendientes</strong><p>A\u00F1ade m\u00FAsica para que suene despu\u00E9s.</p></div><button (click)=\"openSearch()\">A\u00F1adir canciones <span>\u2192</span></button></div>\n              } @else {\n                <div class=\"queue-list\" role=\"list\" aria-label=\"Canciones pendientes\">\n                  @for (item of editableQueue(); track item.index; let i = $index) {\n                    <article class=\"queue-row\" role=\"listitem\" draggable=\"true\" (dragstart)=\"startDrag($event, item)\" (dragover)=\"allowDrop($event)\" (drop)=\"dropOn($event, item)\">\n                      <span class=\"drag-handle\" aria-label=\"Arrastrar para reordenar\" title=\"Arrastrar para reordenar\">\u283F</span><span class=\"queue-number\">{{ (i + 1).toString().padStart(2, '0') }}</span><div class=\"cover-art small-cover\" [class]=\"'cover-art small-cover ' + albumArt(item)\">@if (item.artwork_url) { <img [src]=\"item.artwork_url\" [alt]=\"'Car\u00E1tula de ' + item.album\" loading=\"lazy\"> } @else { <span>\u266B</span> }</div>\n                      <div class=\"track-info\"><strong>{{ item.title }}</strong><span>{{ item.artist || 'Artista desconocido' }}</span></div><span class=\"track-album\">{{ item.album || '\u2014' }}</span><span class=\"track-duration\">{{ duration(item.duration) }}</span>\n                      <div class=\"row-actions\"><button [attr.aria-label]=\"'Escuchar aqu\u00ED: ' + item.title\" title=\"Escuchar aqu\u00ED\" (click)=\"playInBrowser(item)\" [disabled]=\"browserLoading()\">\u25B6</button><button aria-label=\"Subir canci\u00F3n\" title=\"Subir\" (click)=\"move(item, -1)\" [disabled]=\"i === 0 || busy()\">\u2191</button><button aria-label=\"Bajar canci\u00F3n\" title=\"Bajar\" (click)=\"move(item, 1)\" [disabled]=\"i === editableQueue().length - 1 || busy()\">\u2193</button><button class=\"remove-track\" [attr.aria-label]=\"'Quitar ' + item.title\" title=\"Quitar de la cola\" (click)=\"remove(item)\" [disabled]=\"busy()\">\u00D7</button></div>\n                    </article>\n                  }\n                </div>\n              }\n              @if (editableQueue().length) { <div class=\"queue-hint\"><span>\u2727</span> Arrastra para reordenar <i></i> Las canciones enviadas a Alexa quedan protegidas</div> }\n            }\n            <div class=\"queue-footer\"><span>RITMO DIGITAL <i>\u2022</i> TU M\u00DASICA, EN ORDEN</span><button (click)=\"loadDashboard()\">\u00DAltima sincronizaci\u00F3n <span>\u21BB</span></button></div>\n          </section>\n        } @else {\n          <section class=\"home-view\">\n            <div class=\"home-hero\"><div class=\"hero-copy\"><p class=\"eyebrow\">TU M\u00DASICA, EN UN SOLO LUGAR</p><h1>Lo que quieres<br>escuchar, <em>ahora.</em></h1><p>Explora tu biblioteca de iBroadcast y pon \u00E1lbumes y artistas en la cola de Alexa.</p><button class=\"button hero-button\" (click)=\"openSearch()\"><span>\u2315</span> Encuentra m\u00FAsica</button></div><div class=\"hero-art\"><div class=\"hero-disc\"><span>RD</span></div><div class=\"hero-glow\"></div></div></div>\n            <div class=\"home-shortcuts\"><button (click)=\"openAlbums()\"><span class=\"shortcut-icon albums-icon\">\u25A6</span><span>Ver \u00E1lbumes</span><b>\u2192</b></button><button (click)=\"openArtists()\"><span class=\"shortcut-icon artists-icon\">\u266C</span><span>Explorar artistas</span><b>\u2192</b></button><button class=\"random-group-shortcut\" (click)=\"playRandomGroup()\" [disabled]=\"busy()\" aria-label=\"Reproducir un grupo aleatorio con m\u00E1s de 10 canciones\"><span class=\"shortcut-icon random-group-icon\">\u2928</span><span>Grupo aleatorio <small>Artista con m\u00E1s de 10 canciones</small></span><b>\u25B6</b></button><button (click)=\"openQueue()\"><span class=\"shortcut-icon queue-shortcut\">\u224B</span><span>Cola de Alexa <small>{{ pendingCount() }} pendientes</small></span><b>\u2192</b></button></div>\n            <div class=\"home-section-head\"><div><p class=\"eyebrow\">IBROADCAST</p><h2>\u00C1lbumes para descubrir</h2></div><button (click)=\"openAlbums()\">Mostrar todos <span>\u2192</span></button></div>\n            @if (albumsLoading()) { <div class=\"album-grid home-albums skeleton-grid\" role=\"status\" aria-label=\"Cargando \u00E1lbumes\">@for (card of skeletonCards; track card) { <article class=\"album-card skeleton-card\"><span class=\"skeleton skeleton-cover\"></span><span class=\"skeleton skeleton-line skeleton-title\"></span><span class=\"skeleton skeleton-line skeleton-meta\"></span></article> }</div> }\n            @else { <div class=\"album-grid home-albums\">@for (album of albums().slice(0, 6); track album.id ?? album.name) { <article class=\"album-card\"><div class=\"track-menu-wrap card-entity-menu\"><button class=\"track-menu-trigger\" [attr.aria-label]=\"'M\u00E1s opciones para ' + album.name\" [attr.aria-expanded]=\"openActionMenuId() === entityMenuKey('album', album.id)\" (click)=\"toggleActionMenu(entityMenuKey('album', album.id))\" [disabled]=\"busy()\">\u2630</button>@if (openActionMenuId() === entityMenuKey('album', album.id)) { <div class=\"track-menu\" role=\"menu\"><button role=\"menuitem\" (click)=\"addAlbumNext(album)\" [disabled]=\"busy()\">A\u00F1adir a continuaci\u00F3n</button><button role=\"menuitem\" (click)=\"addAlbumLast(album)\" [disabled]=\"busy()\">A\u00F1adir la \u00FAltima</button><button role=\"menuitem\" (click)=\"playAlbum(album)\" [disabled]=\"busy()\">Sustituir cola</button><button role=\"menuitem\" (click)=\"openAlbum(album)\">Ver disco</button><button role=\"menuitem\" (click)=\"toggleEntityRandom('album', album, 'exclude_random')\">{{ isExcluded('album', album.id, 'exclude_random') ? 'Incluir en aleatorio' : 'Excluir de aleatorio' }}</button><button role=\"menuitem\" (click)=\"toggleEntityRandom('album', album, 'exclude_group_random')\">{{ isExcluded('album', album.id, 'exclude_group_random') ? 'Incluir en grupo aleatorio' : 'Excluir de grupo aleatorio' }}</button></div> }</div><div class=\"album-cover\" [class]=\"'album-cover ' + entityArt(album)\">@if (album.artwork_url) { <img [src]=\"album.artwork_url\" [alt]=\"'Car\u00E1tula de ' + album.name\" loading=\"lazy\"> } @else { <span>{{ album.name.charAt(0).toUpperCase() }}</span> }<button class=\"play-fab\" (click)=\"playAlbum(album)\" [disabled]=\"busy()\" [attr.aria-label]=\"'Reproducir ' + album.name + ' y sustituir la cola de Alexa'\" title=\"Sustituye toda la cola de Alexa\">\u25B6</button></div><strong>{{ album.name }}</strong><span>{{ album.artist || 'Artista desconocido' }}@if (album.year) { \u00B7 {{ album.year }} }</span></article> }</div> }\n            <div class=\"home-section-head artist-home-head\"><div><p class=\"eyebrow\">NOMBRES QUE TE GUSTAN</p><h2>Artistas</h2></div><button (click)=\"openArtists()\">Mostrar todos <span>\u2192</span></button></div>\n            @if (artistsLoading()) { <div class=\"artist-grid home-artists skeleton-grid\" role=\"status\" aria-label=\"Cargando artistas\">@for (card of skeletonCards; track card) { <article class=\"artist-card skeleton-card\"><span class=\"skeleton skeleton-circle\"></span><span class=\"skeleton skeleton-line skeleton-title\"></span><span class=\"skeleton skeleton-line skeleton-meta\"></span></article> }</div> }\n            @else { <div class=\"artist-grid home-artists\">@for (artist of artists().slice(0, 5); track artist.id ?? artist.name) { <article class=\"artist-card\"><div class=\"track-menu-wrap card-entity-menu\"><button class=\"track-menu-trigger\" [attr.aria-label]=\"'M\u00E1s opciones para ' + artist.name\" [attr.aria-expanded]=\"openActionMenuId() === entityMenuKey('artist', artist.id)\" (click)=\"toggleActionMenu(entityMenuKey('artist', artist.id))\" [disabled]=\"busy()\">\u2630</button>@if (openActionMenuId() === entityMenuKey('artist', artist.id)) { <div class=\"track-menu\" role=\"menu\"><button role=\"menuitem\" (click)=\"addArtistNext(artist)\" [disabled]=\"busy()\">A\u00F1adir a continuaci\u00F3n</button><button role=\"menuitem\" (click)=\"addArtistLast(artist)\" [disabled]=\"busy()\">A\u00F1adir la \u00FAltima</button><button role=\"menuitem\" (click)=\"playArtist(artist)\" [disabled]=\"busy()\">Sustituir cola</button><button role=\"menuitem\" (click)=\"openAlbums(artist)\">Ver artista</button><button role=\"menuitem\" (click)=\"toggleEntityRandom('artist', artist, 'exclude_random')\">{{ isExcluded('artist', artist.id, 'exclude_random') ? 'Incluir en aleatorio' : 'Excluir de aleatorio' }}</button><button role=\"menuitem\" (click)=\"toggleEntityRandom('artist', artist, 'exclude_group_random')\">{{ isExcluded('artist', artist.id, 'exclude_group_random') ? 'Incluir en grupo aleatorio' : 'Excluir de grupo aleatorio' }}</button></div> }</div><button class=\"artist-avatar\" [class]=\"'artist-avatar ' + entityArt(artist)\" (click)=\"openAlbums(artist)\">@if (artist.artwork_url) { <img [src]=\"artist.artwork_url\" [alt]=\"artist.name\" loading=\"lazy\"> } @else { {{ artist.name.charAt(0).toUpperCase() }} }</button><button class=\"artist-name\" (click)=\"openAlbums(artist)\">{{ artist.name }}</button><span class=\"artist-meta\">{{ artist.track_count ?? 0 }} canciones</span><button class=\"play-fab\" (click)=\"playArtist(artist)\" [disabled]=\"busy()\" [attr.aria-label]=\"'Reproducir ' + artist.name + ' y sustituir la cola de Alexa'\" title=\"Sustituye toda la cola de Alexa\">\u25B6</button></article> }</div> }\n          </section>\n        }\n      </div>\n    </main>\n\n    <aside class=\"browser-player\" aria-label=\"Reproductor web\">\n      <audio #webAudio preload=\"metadata\" (play)=\"browserPlaying.set(true)\" (pause)=\"browserPlaying.set(false)\" (timeupdate)=\"updateBrowserTime()\" (loadedmetadata)=\"updateBrowserTime()\" (durationchange)=\"updateBrowserTime()\" (ended)=\"browserEnded()\" (error)=\"browserAudioError()\"></audio>\n      <div class=\"browser-player-info\"><span class=\"browser-player-art\">@if (browserTrack()?.artwork_url) { <img [src]=\"browserTrack()!.artwork_url\" alt=\"\"> } @else { \u266B }</span><div><strong>{{ browserTrack()?.title || 'Tu m\u00FAsica, aqu\u00ED' }}</strong><small>{{ browserLoading() ? 'Preparando audio\u2026' : browserTrack()?.artist || 'Elige algo de tu cola para escuchar' }}</small></div></div>\n      <div class=\"player-center\"><div class=\"player-controls\"><span class=\"player-label\">REPRODUCTOR WEB</span><button class=\"player-play\" (click)=\"toggleBrowserPlayback()\" [disabled]=\"browserLoading() || (!browserTrack() && !queue().length)\" [attr.aria-label]=\"browserPlaying() ? 'Pausar' : 'Reproducir'\">{{ browserPlaying() ? '\u275A\u275A' : '\u25B6' }}</button><button class=\"player-skip\" (click)=\"browserNext()\" [disabled]=\"!browserTrack() || browserLoading()\" aria-label=\"Siguiente audio\" title=\"Siguiente\">\u25B8\u25B8<span>\u2502</span></button></div><div class=\"player-progress\"><span>{{ browserTime(browserPosition()) }}</span><input type=\"range\" min=\"0\" [max]=\"browserDuration() || 0\" step=\"1\" [value]=\"browserPosition()\" [disabled]=\"!browserDuration()\" (input)=\"seekBrowser($event)\" aria-label=\"Posici\u00F3n de reproducci\u00F3n\"><span>{{ browserTime(browserDuration()) }}</span></div></div>\n      <div class=\"player-extra\"><span aria-hidden=\"true\">\u25D6))</span><input type=\"range\" min=\"0\" max=\"1\" step=\"0.05\" [value]=\"browserVolume()\" (input)=\"setBrowserVolume($event)\" aria-label=\"Volumen\"><button (click)=\"openQueue()\" aria-label=\"Abrir cola\" title=\"Abrir cola\">\u224B</button></div>\n    </aside>\n    <nav class=\"mobile-nav\" aria-label=\"Navegaci\u00F3n m\u00F3vil\"><button [class.active]=\"view() === 'home'\" (click)=\"openHome()\"><span>\u2302</span> Inicio</button><button [class.active]=\"view() === 'search'\" (click)=\"openSearch()\"><span>\u2315</span> Buscar</button><button [class.active]=\"view() === 'albums' || view() === 'artists' || view() === 'album'\" (click)=\"openAlbums()\"><span>\u25A6</span> Biblioteca</button><button [class.active]=\"view() === 'stats'\" (click)=\"openStatistics()\"><span>\u25A5</span> Estad\u00EDsticas</button><button [class.active]=\"view() === 'podcasts' || view() === 'podcast' || view() === 'podcast-latest'\" (click)=\"openPodcasts()\"><span>\u25C9</span> Podcasts</button><button [class.active]=\"view() === 'radios'\" (click)=\"openRadios()\"><span>\u25C9</span> Radios</button><button [class.active]=\"view() === 'logs'\" (click)=\"openLogs()\"><span>\u2637</span> Logs</button><button [class.active]=\"view() === 'queue'\" (click)=\"openQueue()\"><span>\u224B</span> Cola</button></nav>\n  </div>\n}\n", styles: [":host { display: block; min-height: 100dvh; }\n\n.brand-mark { display: inline-flex; align-items: center; justify-content: center; gap: 3px; width: 27px; height: 24px; }\n.brand-mark span { display: block; width: 4px; border-radius: 4px; background: currentColor; }\n.brand-mark span:nth-child(1) { height: 11px; opacity: .62; }.brand-mark span:nth-child(2) { height: 21px; }.brand-mark span:nth-child(3) { height: 15px; opacity: .78; }\n.eyebrow { margin: 0; color: #a7a7a7; font-size: .67rem; line-height: 1.4; font-weight: 760; letter-spacing: .14em; }\nbutton, input { font: inherit; }\nbutton { cursor: pointer; -webkit-tap-highlight-color: transparent; }\nbutton:disabled { cursor: default; opacity: .45; }\n.button { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 44px; padding: 0 18px; border: 0; border-radius: 999px; font-size: .81rem; font-weight: 720; transition: transform .15s, background .18s, box-shadow .18s; }\n.button:active, .icon-button:active, .play-fab:active { transform: scale(.96); }\n.button.primary { color: #111; background: #1ed760; }.button.primary:hover { background: #3be477; }\n.spinner { display: inline-block; width: 15px; height: 15px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: spin .7s linear infinite; }\n@keyframes spin { to { transform: rotate(360deg); } }\n\n/* Authentication and device setup */\n.boot-screen, .setup-screen, .login-screen, .pair-screen { min-height: 100dvh; }\n.boot-screen { display: grid; place-content: center; justify-items: center; gap: 14px; color: #1ed760; background: #090b0a; }.boot-label { color: #a7a7a7; font-size: .82rem; }\n.setup-screen { display: grid; place-items: center; padding: 24px; color: #f7f7f7; background: #090b0a; }.setup-card { width: min(100%, 520px); padding: 48px; border: 1px solid #303330; border-radius: 20px; background: #151715; }.setup-card > .brand-mark { margin-bottom: 34px; color: #1ed760; }.setup-card h1 { margin: 12px 0; font-size: clamp(2.4rem, 6vw, 3.4rem); letter-spacing: -.06em; line-height: 1; }.setup-copy { color: #b3b3b3; line-height: 1.7; }.setup-copy code { color: #1ed760; }.setup-note { display: flex; gap: 9px; margin-top: 25px; padding-top: 16px; border-top: 1px solid #303330; color: #a7a7a7; font-size: .73rem; }.dot { width: 7px; height: 7px; margin-top: 4px; border-radius: 50%; background: #1ed760; }\n.login-screen { display: grid; grid-template-columns: 1fr 1fr; color: #f7f7f7; background: #090b0a; }.login-art { position: relative; display: flex; flex-direction: column; justify-content: space-between; min-height: 100dvh; overflow: hidden; padding: 34px 42px; background: radial-gradient(ellipse at 48% 50%, #215337, #123721 54%, #07140b); }.login-art::before { position: absolute; inset: 14% -10% -24%; border: 1px solid #b3ffc01c; border-radius: 50%; box-shadow: 0 0 0 40px #b3ffc008, 0 0 0 90px #b3ffc006; content: ''; }.art-top, .art-footer, .brand { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; }.brand { justify-content: flex-start; gap: 10px; color: inherit; text-decoration: none; font-size: .72rem; font-weight: 800; letter-spacing: .13em; }.brand-mark { color: #1ed760; }.art-status, .art-footer { color: #c4d9c9; font-size: .61rem; letter-spacing: .12em; }.art-status { display: flex; align-items: center; gap: 8px; }.art-status i, .online-dot { width: 6px; height: 6px; border-radius: 50%; background: #1ed760; box-shadow: 0 0 0 4px #1ed76021; }.art-center { position: relative; z-index: 1; display: flex; align-items: center; flex-direction: column; }.vinyl { position: relative; display: grid; place-items: center; width: clamp(210px, 27vw, 340px); aspect-ratio: 1; border-radius: 50%; background: repeating-radial-gradient(circle, #202420 0 2px, #161a17 3px 6px, #252925 7px 9px); box-shadow: 0 28px 80px #0009; }.vinyl-groove { position: absolute; inset: 14%; border: 1px solid #ffffff14; border-radius: 50%; }.vinyl-label { display: grid; place-items: center; width: 30%; aspect-ratio: 1; border: 5px solid #1a211b; border-radius: 50%; color: #102619; background: #1ed760; }.art-caption { margin: 32px 0 0; text-align: center; font-family: Georgia, serif; font-size: clamp(1.7rem, 3vw, 2.5rem); line-height: 1.1; }.floating-note { position: absolute; color: #1ed760; font-family: Georgia, serif; }.note-one { top: 1%; right: 18%; font-size: 2.3rem; }.note-two { top: 34%; left: 18%; font-size: 1.7rem; }\n.login-side { position: relative; display: flex; align-items: center; justify-content: center; min-height: 100dvh; padding: 60px 10%; background: linear-gradient(145deg, #151715, #090b0a 72%); }.login-form { display: flex; flex-direction: column; width: min(100%, 370px); }.login-form h1 { margin: 13px 0 9px; font-size: clamp(2.4rem, 4vw, 3.1rem); letter-spacing: -.06em; }.login-intro { margin: 0 0 31px; color: #a7a7a7; font-size: .9rem; }.login-form label { margin: 16px 0 8px; color: #d0d0d0; font-size: .73rem; font-weight: 700; }.login-form input { width: 100%; height: 49px; padding: 0 14px; border: 1px solid #535653; border-radius: 7px; outline: none; color: #fff; background: #202320; font-size: .85rem; }.login-form input:focus, .search-box:focus-within, .catalog-search:focus-within { border-color: #1ed760; box-shadow: 0 0 0 2px #1ed76033; }.google-submit { width: 100%; min-height: 51px; margin-top: 26px; border: 1px solid #727772; color: #fff; background: transparent; }.google-submit:hover { border-color: #fff; }.google-mark { width: 19px; height: 19px; }.button-arrow { margin-left: auto; }.login-foot { margin: 17px 0 0; color: #777; text-align: center; font-size: .67rem; }.login-bottom { position: absolute; right: 10%; bottom: 28px; left: 10%; display: flex; justify-content: space-between; color: #737773; font-size: .56rem; letter-spacing: .12em; }.login-mobile-brand { display: none; }.inline-error { display: flex; align-items: flex-start; gap: 8px; margin: 15px 0 0; color: #ff938d; font-size: .75rem; line-height: 1.5; }.inline-error > span { display: grid; place-items: center; flex: 0 0 16px; height: 16px; border-radius: 50%; color: #111; background: #ff8278; font-size: .65rem; font-weight: 800; }\n.pair-screen { display: flex; flex-direction: column; min-height: 100dvh; padding: 26px clamp(20px, 5vw, 74px) 20px; color: #f7f7f7; background: #090b0a; }.pair-topbar { display: flex; align-items: center; justify-content: space-between; }.pair-topbar .brand { cursor: pointer; }.account-pill { display: flex; align-items: center; gap: 9px; padding: 6px 12px 6px 6px; border: 1px solid #343734; border-radius: 30px; color: #c8c8c8; background: #171917; font-size: .7rem; }.avatar { display: grid; place-items: center; flex: 0 0 29px; height: 29px; border-radius: 50%; color: #111; background: #1ed760; font-size: .68rem; font-weight: 800; }.logout-icon { color: #aaa; }.pair-card { width: min(100%, 480px); margin: auto; padding: 12px 0 26px; text-align: center; }.pair-illustration { position: relative; display: grid; place-items: center; width: 185px; height: 150px; margin: 0 auto 14px; }.echo-ring { position: absolute; border: 1px solid #1ed76044; border-radius: 50%; }.ring-a { width: 122px; height: 122px; }.ring-b { width: 159px; height: 159px; border-style: dashed; }.echo-device { position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; width: 88px; height: 88px; border: 1px solid #383d39; border-radius: 50%; background: #202420; }.echo-light { width: 48px; height: 48px; border: 1px solid #1ed760; border-radius: 50%; box-shadow: 0 0 20px #1ed76045; }.echo-line { position: absolute; bottom: 13px; width: 27px; height: 2px; border-radius: 2px; background: #1ed760; }.pair-orbit { position: absolute; top: 11px; right: 13px; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; color: #102619; background: #1ed760; transform: rotate(90deg); }.pair-card h1 { margin: 12px 0; font-size: clamp(2.7rem, 7vw, 3.4rem); letter-spacing: -.06em; line-height: .98; }.pair-card h1 em, .page-heading h1 em, .home-hero h1 em { color: #1ed760; font-style: normal; }.pair-copy { width: min(100%, 330px); margin: 0 auto 25px; color: #a7a7a7; font-size: .88rem; line-height: 1.65; }.pair-start { min-width: 235px; }.pair-code-wrap { width: min(100%, 370px); margin: 0 auto; padding: 20px 22px 17px; border: 1px solid #353935; border-radius: 14px; background: #171917; text-align: left; }.pair-step { color: #a7a7a7; font-size: .61rem; font-weight: 750; letter-spacing: .12em; }.pair-code { margin: 3px 0 10px; color: #1ed760; font-size: 2.55rem; font-weight: 760; letter-spacing: .15em; }.pair-instructions { padding-left: 19px; color: #bbb; font-size: .76rem; line-height: 1.9; }.pair-instructions strong { color: white; }.pair-check { width: 100%; margin: 16px 0 6px; }.pair-check span { margin-left: auto; }.text-button { width: 100%; padding: 8px; border: 0; color: #1ed760; background: transparent; font-size: .71rem; }.pair-expiry, .pair-bottom { color: #777; text-align: center; font-size: .66rem; }.pair-bottom { margin: 0; letter-spacing: .08em; }.pair-bottom span { padding: 0 7px; color: #1ed760; }.centered { justify-content: center; }\n\n/* Listening app */\n.app-shell { min-height: 100dvh; color: #f7f7f7; background: #000; }.sidebar { position: fixed; z-index: 5; inset: 0 auto 0 0; display: flex; flex-direction: column; width: 242px; padding: 25px 12px 16px; background: #000; }.sidebar-brand { justify-content: flex-start; gap: 10px; margin: 0 0 31px 12px; color: #fff; font-size: .72rem; font-weight: 800; letter-spacing: .13em; }.sidebar-brand .brand-mark { width: 31px; height: 31px; color: #1ed760; }.sidebar-label { margin: 0 0 12px 12px; color: #a7a7a7; font-size: .66rem; font-weight: 750; letter-spacing: .09em; }.main-nav { display: grid; gap: 5px; }.main-nav button { display: flex; align-items: center; gap: 14px; min-height: 47px; padding: 0 12px; border: 0; border-radius: 6px; color: #b3b3b3; background: transparent; text-align: left; font-size: .82rem; font-weight: 650; transition: color .15s, background .15s; }.main-nav button:hover, .main-nav button.active { color: #fff; }.main-nav button.active { background: #242424; }.nav-icon { display: grid; place-items: center; width: 21px; color: #b3b3b3; font-size: 1.25rem; line-height: 1; }.main-nav button.active .nav-icon { color: #fff; }.queue-icon { font-size: 1.35rem; transform: rotate(90deg); }.search-icon { font-family: Arial, sans-serif; font-size: 1.55rem; }.nav-count { display: grid; place-items: center; min-width: 21px; height: 21px; margin-left: auto; padding: 0 5px; border-radius: 5px; color: #111; background: #1ed760; font-size: .63rem; font-variant-numeric: tabular-nums; }.sidebar-device { display: flex; align-items: center; gap: 10px; margin: auto 2px 18px; padding: 12px 10px; border: 1px solid #2c302c; border-radius: 8px; background: #121512; }.device-orb { display: grid; place-items: center; width: 31px; height: 31px; border: 1px solid #333933; border-radius: 50%; background: #1b201b; }.device-orb span { width: 9px; height: 9px; border: 1px solid #1ed760; border-radius: 50%; box-shadow: 0 0 0 3px #1ed76022; }.sidebar-device > div:nth-child(2) { display: grid; gap: 3px; }.device-title { color: #e4e4e4; font-size: .67rem; font-weight: 680; }.device-subtitle { color: #888; font-size: .59rem; }.sidebar-device .online-dot { width: 5px; height: 5px; margin-left: auto; }.sidebar-bottom { padding-top: 14px; border-top: 1px solid #282828; }.sidebar-user { display: flex; align-items: center; gap: 9px; }.sidebar-user .avatar { width: 31px; height: 31px; }.user-details { display: grid; gap: 3px; min-width: 0; }.user-details b { overflow: hidden; max-width: 132px; color: #ddd; font-size: .64rem; font-weight: 650; text-overflow: ellipsis; white-space: nowrap; }.user-details small { color: #888; font-size: .58rem; }.more-button { margin-left: auto; border: 0; color: #aaa; background: transparent; font-size: 1.1rem; }.sidebar-version { margin: 17px 0 0 2px; color: #777; font-size: .54rem; letter-spacing: .12em; }.sidebar-version span { padding: 0 5px; color: #1ed760; }\n.main-area { width: calc(100% - 242px); min-height: 100dvh; margin-left: 242px; padding-bottom: 35px; }.topbar { position: sticky; z-index: 4; top: 0; display: flex; align-items: center; justify-content: space-between; height: 66px; padding: 0 clamp(24px, 5vw, 64px); background: #090b0af2; backdrop-filter: blur(16px); }.breadcrumbs { display: flex; align-items: center; gap: 10px; color: #777; font-size: .68rem; }.breadcrumbs strong { color: #eee; font-weight: 650; }.crumb-slash { color: #4b4b4b; }.top-actions { display: flex; align-items: center; gap: 12px; }.connection-label { display: flex; align-items: center; gap: 7px; color: #999; font-size: .65rem; }.connection-label i { width: 5px; height: 5px; border-radius: 50%; background: #1ed760; box-shadow: 0 0 0 3px #1ed7601a; }.icon-button { display: grid; place-items: center; width: 34px; height: 34px; border: 0; border-radius: 50%; color: #d8d8d8; background: #232623; font-size: 1.2rem; }.icon-button:hover { color: #fff; background: #303530; }.small-search { min-height: 36px; padding: 0 14px; color: #111; background: #fff; font-size: .7rem; }.small-search:hover { transform: scale(1.03); }.small-search span { font-size: 1.05rem; }.content-wrap { width: min(100%, 1440px); min-height: calc(100vh - 66px); margin: 0 auto; padding: 30px clamp(24px, 5vw, 64px) 50px; }.page-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; margin-bottom: 26px; }.page-heading h1 { margin: 9px 0 8px; color: #fff; font-size: clamp(2.3rem, 4vw, 3.45rem); font-weight: 760; letter-spacing: -.055em; line-height: 1; }.page-heading > div:first-child > p:last-child { margin: 0; color: #a7a7a7; font-size: .82rem; }.page-heading h1 em { color: #1ed760; font-weight: 750; }\n.home-hero { position: relative; display: flex; align-items: center; justify-content: space-between; min-height: 322px; overflow: hidden; padding: 37px 50px; border-radius: 12px; background: linear-gradient(110deg, #173823 0%, #17452a 44%, #101f15 100%); }.home-hero::after { position: absolute; inset: 0; background: linear-gradient(90deg, #0002, transparent 70%); content: ''; pointer-events: none; }.hero-copy { position: relative; z-index: 1; max-width: 520px; }.hero-copy .eyebrow { color: #b8d8c0; }.home-hero h1 { margin: 13px 0; font-size: clamp(2.65rem, 5vw, 4.1rem); letter-spacing: -.07em; line-height: .98; }.hero-copy > p:not(.eyebrow) { max-width: 410px; margin: 0 0 23px; color: #d1ddd3; font-size: .88rem; line-height: 1.6; }.hero-button { color: #111; background: #fff; }.hero-button:hover { transform: scale(1.04); }.hero-button span { font-size: 1.15rem; }.hero-art { position: absolute; inset: 0 1% 0 auto; display: grid; place-items: center; width: 40%; }.hero-disc { position: relative; z-index: 1; display: grid; place-items: center; width: min(24vw, 300px); aspect-ratio: 1; border: 1px solid #ffffff20; border-radius: 50%; color: #d1f0d8; background: repeating-radial-gradient(circle at center, #183d26 0 2px, #15351f 3px 6px, #1c482a 7px 9px); box-shadow: 0 25px 70px #0008; transform: rotate(-12deg); }.hero-disc::before { position: absolute; inset: 12%; border: 1px solid #ffffff20; border-radius: inherit; content: ''; }.hero-disc span { display: grid; place-items: center; width: 29%; aspect-ratio: 1; border-radius: 50%; color: #0d2815; background: #1ed760; font-size: 1.1rem; font-weight: 800; letter-spacing: -.05em; }.hero-glow { position: absolute; width: 75%; aspect-ratio: 1; border-radius: 50%; background: #1ed76020; filter: blur(45px); }\n.home-shortcuts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 18px 0 38px; }.home-shortcuts > button { display: flex; align-items: center; gap: 12px; min-height: 63px; padding: 8px 12px; border: 0; border-radius: 7px; color: #eee; background: #181a18; text-align: left; font-size: .74rem; font-weight: 680; transition: background .16s; }.home-shortcuts > button:hover { background: #292c29; }.home-shortcuts > button:disabled { cursor: wait; opacity: .65; }.home-shortcuts > button > b { margin-left: auto; color: #777; font-size: 1rem; }.shortcut-icon { display: grid; place-items: center; flex: 0 0 46px; height: 46px; border-radius: 4px; color: #111; font-size: 1.25rem; }.albums-icon { background: linear-gradient(140deg, #e89d73, #663845); }.artists-icon { border-radius: 50%; color: #fff; background: linear-gradient(140deg, #315c7b, #171f2d); }.random-group-icon { border-radius: 50%; color: #172216; background: linear-gradient(140deg, #c0dc8e, #55704c); }.queue-shortcut { color: #e7f4dd; background: linear-gradient(140deg, #466037, #1d2717); }.home-shortcuts small { display: block; margin-top: 4px; color: #999; font-size: .59rem; font-weight: 450; }\n.home-section-head { display: flex; align-items: flex-end; justify-content: space-between; margin: 0 0 13px; }.home-section-head h2 { margin: 3px 0 0; color: #fff; font-size: 1.22rem; letter-spacing: -.025em; }.home-section-head > button { padding: 5px 0; border: 0; color: #aaa; background: transparent; font-size: .67rem; font-weight: 700; }.home-section-head > button:hover { color: #fff; text-decoration: underline; }.home-section-head > button span { margin-left: 5px; color: #1ed760; }.artist-home-head { margin-top: 39px; }\n.album-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; }.home-albums { grid-template-columns: repeat(6, minmax(0, 1fr)); }.album-card { position: relative; display: flex; flex-direction: column; min-width: 0; gap: 7px; padding: 12px; border-radius: 8px; background: #121412; transition: background .18s; }.album-card:hover { background: #1e211e; }.album-cover { position: relative; display: grid; place-items: center; width: 100%; aspect-ratio: 1; overflow: hidden; border-radius: 5px; color: #ffffffe0; box-shadow: 0 8px 20px #0005; }.album-cover::before, .artist-avatar::before { position: absolute; inset: 10%; border: 1px solid #ffffff26; border-radius: inherit; content: ''; }.album-cover > span { font-family: Georgia, serif; font-size: clamp(2rem, 4vw, 3.8rem); font-weight: 700; text-shadow: 0 2px 15px #0005; }.album-card > strong { overflow: hidden; color: #f5f5f5; font-size: .76rem; font-weight: 680; text-overflow: ellipsis; white-space: nowrap; }.album-card > span, .album-card > small { overflow: hidden; color: #a7a7a7; font-size: .65rem; text-overflow: ellipsis; white-space: nowrap; }.album-card > small { color: #777; }.mint { background: linear-gradient(135deg, #95a983, #405a43 55%, #253b2c); }.peach { background: linear-gradient(135deg, #bc8069, #704341 55%, #382b36); }.lilac { background: linear-gradient(135deg, #9883ae, #5a4b6d 55%, #262c3e); }.blue { background: linear-gradient(135deg, #64969a, #315c65 55%, #1f3140); }.yellow { background: linear-gradient(135deg, #c3ae5d, #76693d 55%, #3c322a); }\n.play-fab { position: absolute; right: 10px; bottom: 10px; display: grid; place-items: center; width: 42px; height: 42px; border: 0; border-radius: 50%; color: #111; background: #1ed760; box-shadow: 0 5px 15px #0007; font-size: .9rem; opacity: 0; transform: translateY(5px); transition: opacity .17s, transform .17s; }.album-card:hover .play-fab, .artist-card:hover .play-fab, .album-cover:hover .play-fab, .artist-avatar:hover + .artist-name + .artist-meta + .play-fab { opacity: 1; transform: translateY(0); }.play-fab:hover { background: #42e477; transform: scale(1.06); }.artist-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; }.home-artists { grid-template-columns: repeat(5, minmax(0, 1fr)); }.artist-card { position: relative; display: flex; align-items: center; flex-direction: column; min-width: 0; gap: 7px; padding: 16px 12px; border-radius: 8px; background: #121412; text-align: center; transition: background .18s; }.artist-card:hover { background: #1e211e; }.artist-avatar { position: relative; display: grid; place-items: center; width: min(100%, 138px); aspect-ratio: 1; overflow: hidden; border: 0; border-radius: 50%; color: #fff; background: linear-gradient(135deg, #47636b, #1f302f); box-shadow: 0 8px 20px #0006; font-size: 3rem; font-weight: 760; }.artist-avatar.peach { background: linear-gradient(135deg, #a66255, #402b30); }.artist-avatar.lilac { background: linear-gradient(135deg, #746187, #2f2940); }.artist-avatar.blue { background: linear-gradient(135deg, #44818b, #223d51); }.artist-avatar.yellow { background: linear-gradient(135deg, #9d8b45, #453f2e); }.artist-name { overflow: hidden; max-width: 100%; padding: 0; border: 0; color: #f5f5f5; background: transparent; font-size: .76rem; font-weight: 680; text-overflow: ellipsis; white-space: nowrap; }.artist-name:hover { text-decoration: underline; }.artist-meta { color: #9a9a9a; font-size: .64rem; }.artist-card .play-fab { right: 16px; bottom: 43px; }\n.catalog-search, .search-box { display: flex; align-items: center; height: 48px; padding: 0 15px; border: 1px solid #393d39; border-radius: 7px; background: #1b1f1b; transition: border .18s, box-shadow .18s; }.catalog-search { max-width: 440px; margin: -6px 0 23px; }.catalog-search > span, .search-glyph { margin-right: 11px; color: #a7a7a7; font-family: Arial, sans-serif; font-size: 1.35rem; }.catalog-search input, .search-box input { flex: 1; min-width: 0; border: 0; outline: none; color: #fff; background: transparent; font-size: .82rem; }.catalog-search input::placeholder, .search-box input::placeholder { color: #8b8b8b; }.catalog-view .artist-grid, .catalog-view .album-grid { margin-top: 3px; }.catalog-view .album-card { background: #151715; }.catalog-view .album-card:hover { background: #222522; }.catalog-view .artist-card { background: #151715; }.catalog-view .artist-card:hover { background: #222522; }\n.search-heading { margin-bottom: 24px; }.search-heading h1 { max-width: 680px; }.heading-ornament { position: relative; display: grid; place-items: center; flex: 0 0 80px; width: 80px; height: 80px; margin: 0 4% 8px 0; border: 1px solid #ffffff1b; border-radius: 50%; color: #1ed760; background: #163521; }.heading-ornament::before, .heading-ornament::after { position: absolute; border: 1px solid #ffffff12; border-radius: 50%; content: ''; }.heading-ornament::before { inset: -8px; }.heading-ornament::after { inset: 11px; }.heading-ornament span { z-index: 1; font-size: 1.5rem; }.heading-ornament i, .heading-ornament b { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: #1ed760; }.heading-ornament i { top: -9px; left: 27px; }.heading-ornament b { right: -8px; bottom: 25px; }.search-box { height: 54px; border-color: #4a4e4a; border-radius: 8px; background: #222522; }.search-box input { font-size: .9rem; }.search-box kbd { padding: 4px 6px; border: 1px solid #424642; border-radius: 4px; color: #999; background: #171917; font: inherit; font-size: .6rem; }.filter-row { display: flex; gap: 6px; overflow-x: auto; margin: 12px 0 24px; scrollbar-width: none; }.filter-row::-webkit-scrollbar { display: none; }.filter-row button { padding: 7px 12px; border: 1px solid transparent; border-radius: 999px; color: #d0d0d0; background: #282b28; font-size: .69rem; white-space: nowrap; }.filter-row button:hover { background: #393d39; }.filter-row button.selected { color: #111; background: #fff; font-weight: 680; }.search-empty { display: flex; align-items: center; flex-direction: column; min-height: 280px; padding-top: 54px; text-align: center; }.search-empty h2 { margin: 11px 0 8px; color: #eee; font-size: 1.45rem; font-weight: 700; }.search-empty > p { margin: 0; color: #aaa; font-size: .78rem; line-height: 1.7; }.search-prompt-art { display: grid; place-items: center; width: 80px; height: 80px; border: 1px solid #34513a; border-radius: 50%; color: #1ed760; background: #15231a; }.search-prompt-art span { font-size: 2.2rem; }.suggestion-chips { display: flex; gap: 7px; margin-top: 20px; }.suggestion-chips button { padding: 7px 11px; border: 1px solid #414541; border-radius: 20px; color: #ccc; background: #222522; font-size: .65rem; }.result-heading { display: flex; align-items: flex-end; justify-content: space-between; margin: 28px 0 12px; }.result-heading h2 { margin: 5px 0 0; color: #eee; font-size: .95rem; font-weight: 650; }.add-all { min-height: 36px; padding: 0 13px; border: 1px solid #464a46; color: #eee; background: #202320; font-size: .67rem; }.add-all:hover { border-color: #fff; }.add-all span { color: #1ed760; font-size: 1rem; }\n.result-list { border-top: 1px solid #282b28; }.result-row { display: grid; grid-template-columns: 25px 42px minmax(130px, 1.5fr) minmax(80px, 1fr) 42px 36px; align-items: center; gap: 12px; min-height: 64px; border-bottom: 1px solid #262926; transition: background .15s; }.result-row:hover, .queue-row:hover, .entity-row:hover { background: #1b1e1b; }.result-number, .queue-number { color: #919791; font-size: .64rem; font-variant-numeric: tabular-nums; text-align: center; }.cover-art { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 5px; color: #fff; }.cover-art span { font-family: Georgia, serif; font-size: 1.1rem; opacity: .8; }.track-info { display: grid; gap: 5px; min-width: 0; }.track-info strong { overflow: hidden; color: #f1f1f1; font-size: .75rem; font-weight: 650; text-overflow: ellipsis; white-space: nowrap; }.track-info span, .track-album { overflow: hidden; color: #a7a7a7; font-size: .66rem; text-overflow: ellipsis; white-space: nowrap; }.track-duration { color: #a7a7a7; font-size: .65rem; font-variant-numeric: tabular-nums; }.add-track { display: grid; place-items: center; width: 31px; height: 31px; border: 0; border-radius: 50%; color: #111; background: #1ed760; font-size: .7rem; opacity: 0; transition: opacity .16s, transform .16s; }.result-row:hover .add-track { opacity: 1; }.add-track:hover { transform: scale(1.06); }.load-more { display: block; margin: 20px auto 0; padding: 9px 15px; border: 1px solid #414541; border-radius: 999px; color: #ddd; background: #222522; font-size: .7rem; }.load-more span { margin-left: 7px; color: #1ed760; }.entity-row { display: flex; align-items: center; gap: 13px; min-height: 64px; padding: 0 12px; border-bottom: 1px solid #282b28; }.entity-glyph { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 5px; color: #d8f7df; background: #284430; font-size: 1.05rem; }.entity-row .track-info { flex: 1; }.entity-action { display: flex; align-items: center; gap: 9px; padding: 8px 11px; border: 1px solid #494d49; border-radius: 999px; color: #eee; background: transparent; font-size: .65rem; }.entity-action:hover { border-color: #fff; }.entity-action span { color: #1ed760; }\n.queue-heading-actions { display: flex; align-items: center; gap: 9px; }.add-music { min-height: 38px; padding: 0 14px; color: #111; background: #1ed760; font-size: .71rem; }.add-music:hover { background: #3be477; }.add-music span { font-size: 1.05rem; }.more-queue { font-size: 1rem; }.queue-loading, .search-loading { display: flex; align-items: center; justify-content: center; gap: 12px; min-height: 250px; color: #a7a7a7; font-size: .78rem; }.dark-spinner { color: #1ed760; }.queue-empty { display: flex; align-items: center; flex-direction: column; margin: 58px auto 46px; text-align: center; }.empty-record { display: grid; place-items: center; width: 145px; aspect-ratio: 1; margin-bottom: 25px; border-radius: 50%; background: repeating-radial-gradient(circle, #292d29 0 2px, #171a17 3px 6px, #272c27 7px 9px); box-shadow: 0 12px 32px #0008; }.empty-record > div { display: grid; place-items: center; width: 43px; height: 43px; border: 5px solid #1c211c; border-radius: 50%; color: #102619; background: #1ed760; }.queue-empty .eyebrow { color: #1ed760; }.queue-empty h2 { margin: 11px 0 8px; color: #fff; font-size: 1.7rem; letter-spacing: -.03em; }.queue-empty > p:not(.eyebrow) { margin: 0; color: #a7a7a7; font-size: .78rem; line-height: 1.7; }.queue-empty .button { margin-top: 22px; }.now-playing { display: flex; align-items: center; gap: 15px; margin: 25px 0 29px; padding: 14px 16px; border: 1px solid #2c3c2e; border-radius: 8px; background: linear-gradient(105deg, #1a2b1d, #151815); }.playing-cover { position: relative; display: grid; place-items: center; flex: 0 0 54px; height: 54px; overflow: hidden; border-radius: 5px; color: #fff; }.playing-cover > span { font-family: Georgia, serif; font-size: 1.4rem; }.playing-bars { position: absolute; right: 6px; bottom: 6px; display: flex; align-items: center; gap: 2px; height: 12px; }.playing-bars i { width: 2px; height: 35%; border-radius: 2px; background: currentColor; animation: equalize .8s ease-in-out infinite alternate; }.playing-bars i:nth-child(2) { height: 90%; animation-delay: -.3s; }.playing-bars i:nth-child(3) { height: 55%; animation-delay: -.55s; }.playing-bars i:nth-child(4) { height: 75%; animation-delay: -.1s; }@keyframes equalize { to { height: 28%; } }.playing-info { display: grid; gap: 5px; min-width: 0; }.playing-info .eyebrow { display: flex; align-items: center; gap: 7px; color: #1ed760; font-size: .56rem; }.sound-dot { width: 5px; height: 5px; border-radius: 50%; background: #1ed760; }.playing-info strong { overflow: hidden; color: #fff; font-size: .85rem; text-overflow: ellipsis; white-space: nowrap; }.playing-info > span:last-child { overflow: hidden; color: #a7a7a7; font-size: .69rem; text-overflow: ellipsis; white-space: nowrap; }.playing-info > span:last-child b { padding: 0 4px; color: #777; font-weight: 400; }.now-playing-duration { margin-left: auto; color: #a7a7a7; font-size: .67rem; font-variant-numeric: tabular-nums; }.queue-section-head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 11px; }.queue-section-head h2 { margin: 5px 0 0; color: #e5e5e5; font-size: .9rem; font-weight: 650; }.clear-button { padding: 5px 0; border: 0; color: #aaa; background: transparent; font-size: .68rem; }.clear-button:hover { color: #fff; }.queue-list { border-top: 1px solid #292c29; }.queue-row { display: grid; grid-template-columns: 22px 24px 42px minmax(130px, 1.45fr) minmax(90px, 1fr) 42px 92px; align-items: center; gap: 12px; min-height: 66px; border-bottom: 1px solid #292c29; cursor: grab; transition: background .15s; }.queue-row:active { cursor: grabbing; }.drag-handle { color: #777; font-size: 1rem; text-align: center; touch-action: none; }.row-actions { display: flex; justify-content: flex-end; gap: 1px; opacity: .75; }.row-actions button { display: grid; place-items: center; width: 26px; height: 28px; padding: 0; border: 0; border-radius: 5px; color: #aaa; background: transparent; font-size: .88rem; }.row-actions button:hover:not(:disabled) { color: #fff; background: #333733; }.row-actions .remove-track { margin-left: 3px; font-size: 1.2rem; }.row-actions .remove-track:hover:not(:disabled) { color: #ff938d; }.queue-tail-empty { display: flex; align-items: center; gap: 12px; padding: 15px 12px; border-bottom: 1px solid #292c29; }.queue-tail-empty > span { display: grid; place-items: center; width: 33px; height: 33px; border-radius: 7px; color: #1ed760; background: #1c2b1f; }.queue-tail-empty strong { color: #ddd; font-size: .7rem; }.queue-tail-empty p { margin: 4px 0 0; color: #999; font-size: .63rem; }.queue-tail-empty button { display: flex; align-items: center; gap: 8px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 999px; color: #111; background: #1ed760; font-size: .65rem; }.queue-hint { display: flex; align-items: center; gap: 9px; margin: 16px 0 0; color: #8e8e8e; font-size: .62rem; }.queue-hint > span { color: #1ed760; font-size: 1rem; }.queue-hint i { width: 3px; height: 3px; border-radius: 50%; background: #666; }.queue-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 50px; padding-top: 14px; border-top: 1px solid #292c29; color: #777; font-size: .53rem; letter-spacing: .1em; }.queue-footer i { padding: 0 5px; color: #1ed760; font-style: normal; }.queue-footer button { border: 0; color: #999; background: transparent; font-size: .6rem; letter-spacing: 0; }.queue-footer button span { margin-left: 5px; color: #1ed760; font-size: .9rem; }.global-error { display: flex; align-items: center; gap: 10px; margin: 0 0 20px; padding: 11px 13px; border: 1px solid #5c3735; border-radius: 8px; color: #ffaaa2; background: #2b1817; font-size: .74rem; }.global-error > span:first-child { display: grid; place-items: center; flex: 0 0 17px; height: 17px; border-radius: 50%; color: #111; background: #ff8178; font-size: .65rem; font-weight: 800; }.global-error button { margin-left: auto; border: 0; color: #ffaaa2; background: transparent; font-size: 1.1rem; }.toast { position: fixed; z-index: 10; top: 78px; right: 24px; display: flex; align-items: center; gap: 9px; max-width: min(440px, calc(100vw - 32px)); padding: 12px 16px; border: 1px solid #2e6e40; border-radius: 8px; color: #d5ffe0; background: #15351f; box-shadow: 0 12px 30px #0008; font-size: .74rem; }.toast span { display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; color: #111; background: #1ed760; font-size: .65rem; }.mobile-nav { display: none; }\n\n@media (max-width: 1080px) { .sidebar { width: 210px; }.main-area { width: calc(100% - 210px); margin-left: 210px; }.home-albums { grid-template-columns: repeat(4, minmax(0, 1fr)); }.home-artists { grid-template-columns: repeat(4, minmax(0, 1fr)); }.content-wrap { padding-right: 28px; padding-left: 28px; }.topbar { padding-right: 28px; padding-left: 28px; }.queue-row { grid-template-columns: 18px 18px 38px minmax(100px, 1.5fr) minmax(60px, 1fr) 35px 84px; gap: 8px; }.cover-art { width: 38px; height: 38px; } }\n@media (max-width: 760px) { .login-screen { display: block; background: #090b0a; }.login-art { display: none; }.login-side { min-height: 100dvh; padding: 75px 24px; }.login-mobile-brand { position: absolute; top: 24px; left: 24px; display: flex; align-items: center; gap: 8px; color: #fff; font-size: .62rem; font-weight: 800; letter-spacing: .13em; }.login-mobile-brand .brand-mark { color: #1ed760; }.login-form { width: min(100%, 390px); }.login-bottom { right: 24px; bottom: 19px; left: 24px; font-size: .5rem; }.setup-card { padding: 32px 26px; }.pair-screen { padding: 19px 18px 16px; }.pair-topbar .brand { font-size: .61rem; }.account-pill { gap: 7px; padding-right: 8px; }.account-pill > span:nth-child(2) { overflow: hidden; max-width: 120px; text-overflow: ellipsis; white-space: nowrap; }.pair-card { padding: 0 0 18px; }.pair-illustration { transform: scale(.87); margin-top: -5px; margin-bottom: 1px; }.pair-card h1 { font-size: 2.8rem; }.app-shell { padding-bottom: calc(67px + env(safe-area-inset-bottom)); }.sidebar { display: none; }.main-area { width: 100%; min-height: calc(100dvh - 67px); margin: 0; }.topbar { height: 55px; padding: 0 17px; }.breadcrumbs { font-size: .64rem; }.top-actions { gap: 7px; }.connection-label { display: none; }.refresh-button { width: 31px; height: 31px; }.small-search { min-height: 33px; padding: 0 11px; font-size: .63rem; }.content-wrap { min-height: calc(100dvh - 122px); padding: 22px 17px 31px; }.page-heading { align-items: flex-end; margin-bottom: 22px; }.page-heading h1 { font-size: clamp(2.3rem, 10vw, 3rem); }.page-heading > div:first-child > p:last-child { max-width: 280px; font-size: .71rem; line-height: 1.5; }.home-hero { min-height: 300px; padding: 27px 24px; }.home-hero h1 { font-size: clamp(2.5rem, 11vw, 3.3rem); }.hero-copy { max-width: 78%; }.hero-copy > p:not(.eyebrow) { font-size: .75rem; }.hero-art { right: -12%; width: 48%; opacity: .57; }.hero-disc { width: min(42vw, 210px); }.hero-disc span { font-size: .8rem; }.home-shortcuts { grid-template-columns: 1fr; gap: 7px; margin-bottom: 30px; }.home-shortcuts > button { min-height: 55px; }.shortcut-icon { flex-basis: 40px; height: 40px; }.home-section-head h2 { font-size: 1.05rem; }.home-section-head > button { font-size: .62rem; }.home-albums { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }.home-albums .album-card:nth-child(n+5) { display: none; }.album-card { padding: 9px; }.album-card > strong { font-size: .7rem; }.album-card > span { font-size: .61rem; }.artist-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }.home-artists { grid-template-columns: repeat(2, minmax(0, 1fr)); }.home-artists .artist-card:nth-child(n+5) { display: none; }.artist-avatar { width: min(100%, 112px); font-size: 2.4rem; }.artist-card { padding: 12px 8px; }.artist-card .play-fab { right: 10px; bottom: 40px; }.play-fab { width: 38px; height: 38px; opacity: 1; transform: none; }.catalog-search { margin-top: -4px; }.catalog-view .album-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }.catalog-view .artist-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }.heading-ornament { display: none; }.search-heading { margin-bottom: 20px; }.search-heading h1 { font-size: 2.45rem; }.search-box { height: 48px; padding: 0 11px; }.search-box input { font-size: .77rem; }.search-box kbd { display: none; }.filter-row { margin: 11px 0 20px; }.filter-row button { padding: 7px 10px; font-size: .64rem; }.result-heading { align-items: flex-end; gap: 8px; }.result-heading h2 { font-size: .82rem; }.add-all { min-height: 33px; padding: 0 9px; font-size: .59rem; }.result-row { grid-template-columns: 38px minmax(100px, 1fr) 34px; gap: 9px; min-height: 62px; }.result-number, .result-row .track-album, .result-row .track-duration { display: none; }.add-track { opacity: 1; }.entity-row { gap: 9px; padding: 0 7px; }.entity-action { padding: 7px 9px; font-size: .59rem; }.queue-heading { align-items: flex-end; }.queue-heading-actions { gap: 6px; }.add-music { width: 38px; height: 38px; min-height: 38px; padding: 0; font-size: 0; }.add-music span { font-size: 1.2rem; }.more-queue { width: 34px; height: 34px; }.queue-empty { margin: 48px auto 40px; }.queue-empty h2 { font-size: 1.45rem; }.queue-empty > p:not(.eyebrow) { max-width: 290px; font-size: .72rem; }.now-playing { gap: 11px; margin: 22px 0; padding: 10px; }.playing-cover { flex-basis: 46px; height: 46px; }.playing-info { flex: 1; }.playing-info strong { font-size: .77rem; }.now-playing-duration { font-size: .61rem; }.queue-section-head { margin-bottom: 7px; }.queue-section-head h2 { font-size: .82rem; }.queue-row { grid-template-columns: 16px 37px minmax(100px, 1fr) 72px; gap: 8px; min-height: 63px; }.queue-number, .queue-row .track-album, .queue-row .track-duration { display: none; }.cover-art { width: 37px; height: 37px; }.row-actions { opacity: 1; }.row-actions button { width: 23px; }.row-actions .remove-track { width: 29px; margin: 0; }.queue-hint { align-items: flex-start; gap: 6px; font-size: .57rem; line-height: 1.5; }.queue-hint i { display: none; }.queue-tail-empty { align-items: flex-start; }.queue-tail-empty button { font-size: 0; }.queue-tail-empty button span { font-size: 1rem; }.queue-footer { margin-top: 38px; font-size: .47rem; }.queue-footer button { font-size: .54rem; }.mobile-nav { position: fixed; z-index: 7; right: 0; bottom: 0; left: 0; display: flex; justify-content: space-around; height: calc(64px + env(safe-area-inset-bottom)); padding: 5px 8px env(safe-area-inset-bottom); border-top: 1px solid #282b28; background: #111311f2; backdrop-filter: blur(16px); }.mobile-nav button { display: flex; align-items: center; flex-direction: column; justify-content: center; gap: 3px; min-width: 64px; padding: 3px 8px; border: 0; color: #999; background: transparent; font-size: .57rem; }.mobile-nav button span { font-size: 1.15rem; }.mobile-nav button.active { color: #1ed760; }.toast { top: 62px; right: 12px; left: 12px; max-width: none; font-size: .67rem; } }\n@media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; } }\n.sync-library-button { min-height: 36px; padding: 0 12px; gap: 6px; color: #d8d8d8; background: #232623; font-size: .67rem; }\n.sync-library-button:hover { background: #303530; }\n.sync-library-button > span:first-child { color: #1ed760; font-size: 1.05rem; }\n.sync-library-button.syncing > span:first-child { animation: spin .7s linear infinite; }\n@media (max-width: 760px) { .sync-library-button { width: 31px; height: 31px; min-height: 31px; padding: 0; gap: 0; }.sync-library-label { display: none; } }\n.album-cover > img, .artist-avatar > img, .cover-art > img, .playing-cover > img, .entity-glyph > img { display: block; width: 100%; height: 100%; object-fit: cover; }\n\n/* Collection pages, explicit queue replacement actions, and loading skeletons */\n.catalog-intro { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 190px; margin: 0 0 24px; padding: 30px 34px; overflow: hidden; border: 1px solid #304136; border-radius: 14px; background: radial-gradient(ellipse at 88% 15%, #31553c99, transparent 38%), linear-gradient(115deg, #1b2920, #111512 72%); }\n.catalog-intro h1, .spotlight-copy h1 { margin: 7px 0 9px; color: #fff; font-size: clamp(2.5rem, 5vw, 4rem); line-height: 1; letter-spacing: -.06em; }\n.catalog-intro p:last-child { max-width: 540px; margin: 0; color: #b8c0b9; font-size: .82rem; line-height: 1.65; }\n.catalog-count { position: relative; z-index: 1; display: grid; justify-items: end; gap: 4px; color: #97a59a; font-size: .57rem; font-weight: 750; letter-spacing: .12em; }\n.catalog-count strong { color: #e9f7ec; font-size: 3.6rem; line-height: 1; letter-spacing: -.07em; }\n.artist-catalog-intro { background: radial-gradient(ellipse at 88% 15%, #345c69aa, transparent 38%), linear-gradient(115deg, #1b2829, #111512 72%); border-color: #304346; }\n.album-catalog-intro { background: radial-gradient(ellipse at 88% 15%, #66553399, transparent 38%), linear-gradient(115deg, #292319, #111512 72%); border-color: #48402d; }\n.artist-spotlight { position: relative; display: grid; grid-template-columns: 178px minmax(0, 1fr); align-items: center; gap: 28px; min-height: 260px; margin: 0 0 24px; padding: 28px 34px; overflow: hidden; border: 1px solid #34483a; border-radius: 14px; background: radial-gradient(ellipse at 85% 15%, #356b4590, transparent 42%), linear-gradient(115deg, #1a2a1d, #111512 75%); }\n.spotlight-art { position: relative; display: grid; place-items: center; width: 178px; aspect-ratio: 1; overflow: hidden; border-radius: 10px; color: #fff; box-shadow: 0 18px 38px #0008; font-size: 4rem; font-weight: 800; }\n.spotlight-art > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\n.spotlight-copy { position: relative; z-index: 1; min-width: 0; }\n.spotlight-copy h1 { overflow-wrap: anywhere; }\n.spotlight-copy > p:not(.eyebrow) { margin: 0; color: #b8c0b9; font-size: .76rem; }\n.spotlight-actions { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 20px; }\n.spotlight-actions .button { min-height: 39px; font-size: .67rem; }\n.spotlight-orbit { position: absolute; right: 5%; bottom: -90px; color: #d6ffe20a; font-size: 23rem; line-height: 1; transform: rotate(-18deg); }\n.catalog-view .artist-card, .catalog-view .album-card { border: 1px solid #272e29; background: linear-gradient(150deg, #1a1e1a, #111311 82%); box-shadow: 0 8px 24px #0002; }\n.catalog-view .artist-card { gap: 10px; padding: 18px 14px 14px; }\n.catalog-view .artist-card:hover, .catalog-view .album-card:hover { border-color: #43564a; background: linear-gradient(150deg, #222a23, #141714 82%); transform: translateY(-3px); }\n.catalog-view .artist-avatar { width: min(100%, 150px); box-shadow: 0 12px 30px #0008; }\n.catalog-view .artist-name { max-width: 100%; font-size: .85rem; }\n.catalog-view .artist-meta { min-height: 1em; }\n.catalog-view .album-card { gap: 9px; padding: 13px; }\n.catalog-view .album-cover { border-radius: 8px; }\n.catalog-view .album-card > strong { font-size: .82rem; }\n.catalog-view .album-card > span { font-size: .69rem; }\n.collection-play { width: 100%; min-height: 36px; margin-top: 3px; padding: 0 7px; border: 1px solid #3a7048; border-radius: 999px; color: #dfffe6; background: #1b3823; font-size: .59rem; font-weight: 720; transition: background .15s, border-color .15s, transform .15s; }\n.collection-play:hover:not(:disabled) { border-color: #1ed760; color: #08150b; background: #1ed760; transform: translateY(-1px); }\n.collection-play:disabled { cursor: wait; opacity: .68; }\n.catalog-view .random-flags { justify-content: center; }\n.album-cover { padding: 0; border: 0; cursor: pointer; }\n.album-title-link { padding: 0; overflow: hidden; border: 0; color: #f5f5f5; background: transparent; font-size: .82rem; font-weight: 680; text-align: left; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }\n.album-title-link:hover { text-decoration: underline; }\n.collection-view { display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border: 1px solid #344339; border-radius: 5px; color: #d7e5d9; background: #1c261f; font-size: .65rem; font-weight: 650; cursor: pointer; }\n.collection-view:hover { border-color: #1ed760; color: #fff; }\n.collection-tracks-section { margin-top: 38px; }\n.collection-tracks-section .home-section-head { margin-bottom: 14px; }\n.collection-tracks-section .home-section-head h2 { font-size: 1.15rem; }\n.collection-loading { padding: 18px; color: #999; font-size: .8rem; }\n.collection-track-list { margin-top: 5px; }\n.collection-back { margin: 0 0 18px; }\n.album-spotlight .spotlight-art { border-radius: 9px; }\n.album-spotlight .spotlight-art img { width: 100%; height: 100%; object-fit: cover; }\n.track-add-button { width: 34px; height: 34px; border: 1px solid #384139; border-radius: 50%; color: #1ed760; background: #151915; font-size: 1.2rem; cursor: pointer; }\n.track-add-button:hover { border-color: #1ed760; background: #1d2a20; }\n.track-add-button:disabled { opacity: .45; cursor: wait; }\n.skeleton { display: block; overflow: hidden; border-radius: 7px; background: linear-gradient(100deg, #202520 20%, #343b34 38%, #202520 56%); background-size: 220% 100%; animation: skeleton-shimmer 1.35s ease-in-out infinite; }\n@keyframes skeleton-shimmer { to { background-position-x: -220%; } }\n.skeleton-grid { align-items: stretch; }\n.skeleton-card { pointer-events: none; }\n.skeleton-circle { width: min(100%, 138px); aspect-ratio: 1; border-radius: 50%; }\n.skeleton-cover { width: 100%; aspect-ratio: 1; border-radius: 7px; }\n.skeleton-line { width: 76%; height: 11px; }\n.skeleton-title { width: 68%; height: 15px; }\n.skeleton-meta { width: 44%; height: 10px; }\n.skeleton-button { width: 100%; height: 34px; border-radius: 999px; }\n.search-skeleton, .queue-skeleton { display: grid; gap: 0; border-top: 1px solid #282b28; }\n.search-skeleton-row, .queue-skeleton-row { display: grid; grid-template-columns: 42px minmax(100px, 1fr) 75px; align-items: center; gap: 12px; min-height: 64px; border-bottom: 1px solid #262926; }\n.search-skeleton-row .skeleton-cover, .queue-skeleton-row .skeleton-cover { width: 42px; height: 42px; }\n.search-skeleton-row .skeleton-line, .queue-skeleton-row .skeleton-line { width: min(78%, 250px); }\n.search-skeleton-row .skeleton-button, .queue-skeleton-row .skeleton-button { width: 65px; height: 28px; }\n.radio-skeleton-row { display: grid; grid-template-columns: 24px minmax(80px, 1fr); align-items: center; gap: 9px; min-height: 43px; padding: 0 5px; border-bottom: 1px solid #292d29; }\n.skeleton-check { width: 20px; height: 20px; border-radius: 5px; }\n.radio-skeleton-row .skeleton-line { width: min(75%, 220px); }\n.radio-skeleton-list { display: grid; }\n.radio-skeleton-saved { display: grid; grid-template-columns: 38px minmax(80px, 1fr) 68px; align-items: center; gap: 11px; min-height: 62px; border-top: 1px solid #292d29; }\n.radio-skeleton-saved .skeleton-circle { width: 38px; height: 38px; }\n.radio-skeleton-saved .skeleton-line { width: 75%; }\n.radio-skeleton-saved .skeleton-button { width: 64px; height: 28px; }\n@media (max-width: 760px) {\n  .catalog-intro { min-height: 150px; padding: 22px 19px; }\n  .catalog-intro h1, .spotlight-copy h1 { font-size: clamp(2.25rem, 10vw, 3rem); }\n  .catalog-intro p:last-child { max-width: 250px; font-size: .7rem; }\n  .catalog-count strong { font-size: 2.6rem; }\n  .catalog-count { font-size: .48rem; }\n  .artist-spotlight { grid-template-columns: 92px minmax(0, 1fr); gap: 15px; min-height: 180px; padding: 18px 15px; }\n  .spotlight-art { width: 92px; border-radius: 7px; font-size: 2.3rem; }\n  .spotlight-copy h1 { margin: 5px 0 7px; }\n  .spotlight-copy > p:not(.eyebrow) { font-size: .64rem; }\n  .spotlight-actions { gap: 6px; margin-top: 12px; }\n  .spotlight-actions .button { min-height: 34px; padding-inline: 9px; font-size: .56rem; }\n  .spotlight-orbit { right: -20px; bottom: -45px; font-size: 12rem; }\n  .catalog-view .artist-card { padding: 13px 8px 10px; }\n  .catalog-view .artist-avatar { width: min(100%, 112px); }\n  .catalog-view .album-card { padding: 9px; }\n  .collection-play { min-height: 34px; font-size: .53rem; }\n  .catalog-view .random-flags button { padding-inline: 5px; font-size: .48rem; }\n  .search-skeleton-row, .queue-skeleton-row { grid-template-columns: 38px minmax(70px, 1fr) 36px; gap: 9px; }\n  .search-skeleton-row .skeleton-cover, .queue-skeleton-row .skeleton-cover { width: 37px; height: 37px; }\n}\n\n.result-row { position: relative; grid-template-columns: 25px 42px minmax(120px, 1.5fr) minmax(70px, 1fr) 42px auto 36px 34px; }\n.collection-track-list .result-row { grid-template-columns: 25px 42px minmax(120px, 1fr) 42px 36px 34px; }\n.track-menu-wrap { position: relative; display: grid; place-items: center; }\n.track-menu-trigger { display: grid; place-items: center; width: 31px; height: 31px; padding: 0; border: 0; border-radius: 50%; color: #aaa; background: transparent; font-size: .86rem; letter-spacing: -3px; }\n.track-menu-trigger:hover, .track-menu-trigger[aria-expanded=\"true\"] { color: #fff; background: #333733; }\n.track-menu { position: absolute; z-index: 8; top: calc(100% + 5px); right: 0; display: grid; width: max-content; min-width: 190px; padding: 5px; border: 1px solid #3a3e3a; border-radius: 8px; background: #202320; box-shadow: 0 12px 28px #000b; }\n.track-menu button { padding: 9px 11px; border: 0; border-radius: 5px; color: #e8e8e8; background: transparent; text-align: left; font-size: .68rem; white-space: nowrap; }\n.track-menu button:hover:not(:disabled), .track-menu button:focus-visible { color: #fff; background: #343934; outline: none; }\n.track-menu button:disabled { color: #777; }\n.track-menu-trigger:focus-visible { outline: 2px solid #1ed760; outline-offset: 2px; }\n.card-entity-menu { position: absolute; z-index: 6; top: 8px; right: 8px; }\n.card-entity-menu .track-menu { top: calc(100% + 4px); }\n.entity-menu-wrap { flex: 0 0 31px; }\n@media (max-width: 760px) {\n  .search-view .result-row { grid-template-columns: 38px minmax(50px, 1fr) 55px 34px 30px; gap: 7px; }\n  .collection-track-list .result-row { grid-template-columns: 37px minmax(60px, 1fr) 30px 30px; gap: 8px; }\n  .collection-track-list .result-number, .collection-track-list .result-row .track-duration { display: none; }\n  .track-menu-trigger { width: 29px; height: 29px; }\n}\n\n/* Library statistics */\n.stats-view { display: grid; gap: 18px; }\n.stats-hero { position: relative; display: flex; align-items: center; min-height: 260px; padding: 32px 38px; overflow: hidden; border: 1px solid #344437; border-radius: 14px; background: radial-gradient(ellipse at 80% 45%, #315d3b9c, transparent 43%), linear-gradient(112deg, #1b291e, #111411 75%); }\n.stats-hero > div:first-child { position: relative; z-index: 1; max-width: 570px; }\n.stats-hero h1 { margin: 8px 0 12px; color: #fff; font-size: clamp(2.8rem, 5.4vw, 4.6rem); line-height: .98; letter-spacing: -.065em; }\n.stats-hero h1 em { color: #8de7a3; font-family: Georgia, serif; font-weight: 450; }\n.stats-hero > div:first-child > p:not(.eyebrow) { max-width: 490px; margin: 0; color: #b4beb6; font-size: .8rem; line-height: 1.65; }\n.stats-updated { display: inline-block; margin-top: 15px; color: #8c9b8f; font-size: .61rem; }\n.stats-hero-art { position: absolute; top: 50%; right: 11%; display: grid; place-items: center; width: 230px; aspect-ratio: 1; transform: translateY(-50%); }\n.stats-disc { display: grid; place-items: center; width: 100%; aspect-ratio: 1; border: 1px solid #c9f6d02a; border-radius: 50%; background: repeating-radial-gradient(circle, #27362b 0 2px, #141a15 3px 6px, #253228 7px 9px); box-shadow: 0 20px 50px #0008, 0 0 65px #50b56a24; animation: stats-vinyl 22s linear infinite; }\n.stats-disc::before { width: 39%; aspect-ratio: 1; border: 1px solid #a1e5ad55; border-radius: 50%; background: radial-gradient(circle, #1ed760 0 7%, #233d29 8% 22%, #111 23%); content: ''; }\n.stats-disc > span { position: absolute; color: #dfffe4; font-size: .67rem; font-weight: 850; letter-spacing: .12em; }\n.stats-hero-art > i, .stats-hero-art > b { position: absolute; z-index: 1; color: #b9ffd04d; font-size: 2.2rem; font-style: normal; }\n.stats-hero-art > i { top: 2%; right: 7%; }.stats-hero-art > b { bottom: 5%; left: 0; }\n@keyframes stats-vinyl { to { transform: rotate(360deg); } }\n.stats-refresh { position: absolute; z-index: 2; top: 17px; right: 17px; display: grid; place-items: center; width: 36px; height: 36px; border: 1px solid #ffffff2a; border-radius: 50%; color: #d9e8dc; background: #10151199; font-size: 1.05rem; }\n.stats-refresh:hover:not(:disabled) { border-color: #1ed760; color: #1ed760; }.stats-refresh:disabled { cursor: wait; }\n.stats-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 11px; }\n.stats-kpi { display: grid; align-content: start; gap: 7px; min-height: 130px; padding: 17px 18px; border: 1px solid #292f2a; border-radius: 9px; background: linear-gradient(145deg, #191c19, #111311); }\n.stats-kpi > span { color: #8e9b91; font-size: .56rem; font-weight: 760; letter-spacing: .11em; }\n.stats-kpi > strong { color: #f5f7f5; font-size: clamp(1.65rem, 3vw, 2.45rem); line-height: 1; letter-spacing: -.055em; font-variant-numeric: tabular-nums; }\n.stats-kpi > small { color: #898f8a; font-size: .61rem; }\n.accent-kpi { border-color: #34513b; background: radial-gradient(ellipse at 100% 0%, #284a3199, transparent 62%), #151a16; }\n.accent-kpi > strong { color: #a3efb1; }\n.ignored-kpi { border-color: #553236; background: radial-gradient(ellipse at 100% 0%, #54292f55, transparent 62%), #191415; }\n.ignored-kpi > strong { color: #ff9d9d; }\n.stats-panels { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }\n.stats-panel { min-width: 0; padding: 19px 20px; border: 1px solid #292e2a; border-radius: 10px; background: #121512; }\n.stats-panel-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px; margin-bottom: 17px; }\n.stats-panel-head h2 { margin: 4px 0 0; color: #f0f2f0; font-size: .96rem; letter-spacing: -.02em; }\n.stats-panel-head > span { color: #89918b; font-size: .59rem; }\n.listening-timeline { grid-column: 1 / -1; }\n.listening-timeline .stats-panel-head > span { display: flex; align-items: center; gap: 5px; }\n.listening-timeline .stats-panel-head > span i { width: 7px; height: 7px; margin-left: 5px; border-radius: 50%; background: #42d36a; }\n.listening-timeline .stats-panel-head > span .legend-ignored { background: #ed777e; }\n.listening-chart { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 8px; min-height: 145px; padding-top: 8px; border-bottom: 1px solid #323833; }\n.listening-month { display: grid; grid-template-rows: 112px auto; justify-items: center; gap: 7px; min-width: 0; }\n.listening-bars { display: flex; align-items: end; justify-content: center; gap: 3px; width: 100%; height: 112px; border-bottom: 1px solid #252a26; }\n.listening-bars > i { display: block; width: min(15px, 35%); min-height: 0; border-radius: 3px 3px 0 0; }\n.listened-bar { background: linear-gradient(0deg, #187d36, #48de70); }\n.ignored-bar { background: linear-gradient(0deg, #9e4149, #f1848a); }\n.listening-month > small { color: #929a94; font-size: .52rem; text-transform: capitalize; }\n.recent-status { display: grid; place-items: center; width: 25px; height: 25px; border-radius: 50%; color: #74e692; background: #1d3925; font-size: .72rem; }\n.recent-status.recent-ignored { color: #ff999e; background: #3d2226; }\n.stats-bars { display: grid; gap: 15px; }\n.stats-bar-row > div { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 6px; }\n.stats-bar-row strong { overflow: hidden; color: #dce3dd; font-size: .68rem; font-weight: 630; text-overflow: ellipsis; white-space: nowrap; }\n.stats-bar-row > div > span { flex: 0 0 auto; color: #858e87; font-size: .57rem; }\n.stats-bar-track { display: block; height: 5px; overflow: hidden; border-radius: 9px; background: #252a26; }\n.stats-bar-track i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #188a3b, #48e578); }\n.decade-chart { display: flex; align-items: end; justify-content: space-around; gap: 8px; min-height: 195px; padding: 10px 0 0; border-bottom: 1px solid #323833; }\n.decade-column { display: flex; align-items: center; flex-direction: column; justify-content: end; gap: 6px; height: 182px; min-width: 0; }\n.decade-column > strong { color: #b8c7bc; font-size: .58rem; font-variant-numeric: tabular-nums; }\n.decade-bar { display: flex; align-items: end; width: clamp(18px, 3vw, 30px); height: 130px; overflow: hidden; border-radius: 5px 5px 2px 2px; background: #202620; }\n.decade-bar i { display: block; width: 100%; min-height: 5px; border-radius: 5px 5px 0 0; background: linear-gradient(0deg, #147533, #53e17b); }\n.decade-column small { overflow: hidden; max-width: 65px; color: #929a94; font-size: .53rem; text-overflow: ellipsis; white-space: nowrap; }\n.stats-rank-list { display: grid; }\n.recent-panel { grid-column: 1 / -1; }\n.stats-rank-row { display: grid; grid-template-columns: 25px 40px minmax(0, 1fr); align-items: center; gap: 10px; min-height: 59px; border-top: 1px solid #252a26; }\n.stats-rank-number { color: #69736c; font-size: .59rem; font-variant-numeric: tabular-nums; }\n.stats-rank-art { display: grid; place-items: center; width: 40px; height: 40px; overflow: hidden; color: #d9e8dc; background: linear-gradient(135deg, #46624b, #1d2c21); font-size: .95rem; font-weight: 750; }\n.artist-rank-art { border-radius: 50%; }.album-rank-art { border-radius: 5px; }\n.stats-rank-art img { width: 100%; height: 100%; object-fit: cover; }\n.stats-rank-info { display: grid; gap: 3px; min-width: 0; }\n.stats-rank-info strong { overflow: hidden; color: #e2e6e2; font-size: .68rem; font-weight: 620; text-overflow: ellipsis; white-space: nowrap; }\n.stats-rank-info > span { overflow: hidden; color: #89918b; font-size: .56rem; text-overflow: ellipsis; white-space: nowrap; }\n.stats-rank-info > i { display: block; height: 3px; margin-top: 2px; overflow: hidden; border-radius: 6px; background: #262b27; }\n.stats-rank-info > i > b { display: block; height: 100%; border-radius: inherit; background: #31bd58; }\n.stats-empty { margin: 25px 0; color: #8d968f; font-size: .68rem; }\n.stats-skeleton { align-items: stretch; }\n.stats-skeleton .stats-kpi { min-height: 130px; }\n.stats-skeleton .skeleton-line { margin-top: 8px; }\n.stats-skeleton-panels .stats-panel { display: grid; align-content: start; gap: 12px; min-height: 210px; }\n.stats-skeleton-panels .stats-panel:first-child { grid-column: 1 / -1; }\n@media (max-width: 980px) { .stats-hero-art { right: 5%; opacity: .7; }.stats-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\n@media (max-width: 760px) {\n  .stats-view { gap: 12px; }\n  .stats-hero { min-height: 220px; padding: 24px 20px; }\n  .stats-hero h1 { font-size: clamp(2.65rem, 12vw, 3.5rem); }\n  .stats-hero > div:first-child > p:not(.eyebrow) { max-width: 260px; font-size: .69rem; }\n  .stats-hero-art { right: -40px; width: 170px; opacity: .48; }\n  .stats-updated { max-width: 210px; font-size: .55rem; }\n  .stats-refresh { top: 12px; right: 12px; }\n  .stats-kpis { gap: 8px; }\n  .stats-kpi { min-height: 112px; padding: 13px 12px; }\n  .stats-kpi > strong { font-size: clamp(1.45rem, 7vw, 2rem); }\n  .stats-kpi > small { font-size: .55rem; }\n  .stats-panels { grid-template-columns: 1fr; gap: 10px; }\n  .listening-timeline { grid-column: auto; overflow: hidden; }\n  .recent-panel { grid-column: auto; }\n  .listening-chart { grid-template-columns: repeat(12, minmax(34px, 1fr)); gap: 4px; overflow-x: auto; }\n  .stats-panel { padding: 15px; }\n  .decade-chart { justify-content: flex-start; gap: 12px; overflow-x: auto; }\n  .decade-column { flex: 1 0 29px; }\n}\n.album-cover > img, .artist-avatar > img { position: absolute; inset: 0; }\n.album-cover::before { z-index: 1; pointer-events: none; }\n.album-cover .play-fab { z-index: 2; }\n.cover-art, .playing-cover, .entity-glyph { overflow: hidden; }\n.entity-glyph > img { border-radius: inherit; }\n@media (max-width: 1080px) { .home-shortcuts { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\n@media (max-width: 760px) { .home-shortcuts { grid-template-columns: 1fr; } }\n\n/* Random controls and artist radios */\n.random-flags { display: flex; flex-wrap: wrap; gap: 5px; }\n.random-flags button { min-height: 27px; padding: 0 8px; border: 1px solid #3a403a; border-radius: 999px; color: #a9afa9; background: #171a17; font-size: .57rem; transition: color .15s, border-color .15s, background .15s; }\n.random-flags button:hover { color: #fff; border-color: #777; }\n.random-flags button.flag-active { color: #fff; border-color: #f04452; background: #a91f2b; box-shadow: 0 0 0 1px #f0445233; }\n.random-flags button.flag-active:hover { color: #fff; border-color: #ff727c; background: #c52a37; }\n.random-flags button:focus-visible { outline: 2px solid #f04452; outline-offset: 2px; }\n.card-random-flags { justify-content: center; margin-top: 4px; }\n.card-random-flags button { padding-inline: 6px; font-size: .53rem; }\n.compact-random-flags { gap: 3px; }\n.compact-random-flags button { min-width: 30px; min-height: 25px; padding: 0 3px; font-size: .58rem; font-weight: 750; }\n.entity-row .random-flags { flex-wrap: nowrap; }\n.radio-layout { display: grid; grid-template-columns: minmax(300px, .9fr) minmax(300px, 1.1fr); gap: 18px; align-items: start; }\n.radio-editor, .saved-radios { min-width: 0; padding: 20px; border: 1px solid #292d29; border-radius: 10px; background: #121512; }\n.radio-editor-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }\n.radio-editor-head h2 { margin: 4px 0 0; color: #f3f3f3; font-size: 1rem; letter-spacing: -.02em; }\n.radio-editor-head .text-button { width: auto; }\n.radio-name-field { display: grid; gap: 8px; margin-bottom: 16px; color: #bcbfbc; font-size: .68rem; font-weight: 650; }\n.radio-name-field input { height: 42px; padding: 0 12px; border: 1px solid #383d38; border-radius: 6px; outline: none; color: #fff; background: #1b1f1b; font-size: .77rem; }\n.radio-name-field input:focus { border-color: #1ed760; box-shadow: 0 0 0 2px #1ed76033; }\n.radio-editor .catalog-search { max-width: none; margin: 0 0 10px; }\n.radio-artist-list { max-height: 330px; overflow: auto; border-top: 1px solid #292d29; }\n.radio-artist-choice { display: grid; grid-template-columns: 24px minmax(0, 1fr) auto; align-items: center; gap: 9px; width: 100%; min-height: 43px; padding: 0 5px; border: 0; border-bottom: 1px solid #292d29; color: #e3e5e3; background: transparent; text-align: left; font-size: .71rem; }\n.radio-artist-choice:hover, .radio-artist-choice.selected { background: #1b211c; }\n.radio-artist-choice small { color: #888; font-size: .6rem; }\n.radio-check { display: grid; place-items: center; width: 20px; height: 20px; border: 1px solid #4b514b; border-radius: 5px; color: #111; background: transparent; font-size: .68rem; }\n.radio-artist-choice.selected .radio-check { border-color: #1ed760; background: #1ed760; }\n.radio-editor-footer { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 14px; color: #9a9f9a; font-size: .65rem; }\n.radio-editor-footer .button { min-height: 37px; font-size: .67rem; }\n.saved-radio { display: flex; align-items: center; gap: 11px; min-height: 62px; border-top: 1px solid #292d29; }\n.saved-radio-icon { display: grid; place-items: center; flex: 0 0 38px; height: 38px; border-radius: 7px; color: #111; background: linear-gradient(140deg, #1ed760, #a6e99a); font-size: 1.15rem; }\n.saved-radio > div { display: grid; gap: 4px; min-width: 0; flex: 1; }\n.saved-radio strong { overflow: hidden; color: #eee; font-size: .74rem; text-overflow: ellipsis; white-space: nowrap; }\n.saved-radio small { color: #888; font-size: .6rem; }\n.radio-edit { display: grid; place-items: center; width: 30px; height: 30px; border: 1px solid #3b403b; border-radius: 50%; color: #c6c9c6; background: transparent; }\n.radio-edit:hover { color: #fff; border-color: #888; }\n@media (max-width: 900px) { .radio-layout { grid-template-columns: 1fr; } }\n@media (max-width: 760px) {\n  .result-row { grid-template-columns: 38px minmax(70px, 1fr) 55px 34px; }\n  .result-row .compact-random-flags { display: flex; }\n  .entity-row { flex-wrap: wrap; padding-block: 8px; }\n  .entity-row .random-flags { margin-left: 48px; }\n  .entity-row .secondary-entity-action { margin-left: auto; }\n  .radios-view .radio-editor, .radios-view .saved-radios { padding: 15px; }\n  .mobile-nav button { min-width: 0; flex: 1; padding-inline: 2px; font-size: .54rem; }\n}\n.result-row { grid-template-columns: 25px 42px minmax(130px, 1.5fr) minmax(80px, 1fr) 42px 55px 36px; }\n@media (max-width: 760px) { .result-row { grid-template-columns: 38px minmax(70px, 1fr) 55px 34px; } }\n\n/* Podcasts */\n.podcast-hero { position: relative; overflow: hidden; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 32px 36px; border-radius: 14px; background: linear-gradient(110deg, #1d3828, #14221a 65%, #1c3b28); }\n.podcast-hero h1 { margin: 9px 0; color: #fff; font-size: clamp(2rem, 3.8vw, 3.1rem); line-height: 1.08; letter-spacing: -.045em; }\n.podcast-hero h1 em { color: #48df79; font-family: Georgia, serif; font-weight: 400; }\n.podcast-hero p:not(.eyebrow) { max-width: 520px; margin: 0; color: #b6c8ba; font-size: .82rem; line-height: 1.6; }\n.podcast-hero-icon { display: grid; place-items: center; flex: 0 0 110px; height: 110px; border: 1px solid #ffffff20; border-radius: 50%; color: #a7e7b6; background: #ffffff0a; font-size: 4rem; }\n.podcast-form { margin: 18px 0 34px; padding: 17px 20px; border: 1px solid #303a31; border-radius: 12px; background: #171d19; }\n.podcast-form label { display: block; color: #f3f5f3; font-size: .78rem; font-weight: 700; }\n.podcast-form label small { margin-left: 9px; color: #a3afa5; font-size: .7rem; font-weight: 400; }\n.podcast-form-controls { display: flex; gap: 10px; margin-top: 11px; }\n.podcast-form input { flex: 1 1 auto; min-width: 0; padding: 11px 13px; border: 1px solid #465047; border-radius: 7px; color: #fff; background: #0e1410; font: inherit; font-size: .78rem; }\n.podcast-list-heading { display: flex; align-items: end; justify-content: space-between; margin-bottom: 15px; }\n.podcast-list-heading h2 { margin: 5px 0 0; font-size: 1.35rem; }\n.podcast-list-heading > span { color: #9aa69c; font-size: .72rem; }\n.podcast-grid-card .podcast-cover { padding: 0; border: 0; background: linear-gradient(135deg, #397c50, #1c3b28); cursor: pointer; }\n.podcast-grid-card .podcast-grid-meta { min-height: 2.4em; overflow: visible; line-height: 1.2; white-space: normal; }\n.podcast-grid-card .collection-view { margin-top: auto; }\n.podcast-grid-delete { align-self: flex-start; padding: 4px 0; color: #aeb8af; font-size: .65rem; }\n.podcast-grid-delete:hover { color: #fff; }\n.podcast-card { margin: 0 0 10px; overflow: hidden; border: 1px solid #303a31; border-radius: 11px; background: #171d19; }\n.podcast-header { display: grid; grid-template-columns: 64px minmax(0, 1fr) auto auto; align-items: center; gap: 16px; padding: 14px 18px; }\n.podcast-art { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 9px; color: #b5ffcb; background: linear-gradient(135deg, #397c50, #1c3b28); font-size: 2rem; }\n.podcast-details { min-width: 0; }.podcast-details .eyebrow { color: #8edca4; font-size: .58rem; }.podcast-details h2 { margin: 5px 0; color: #fff; font-size: 1rem; line-height: 1.25; overflow-wrap: anywhere; }.podcast-details p { margin: 0; color: #aab8ad; font-size: .69rem; }\n.podcast-expand, .episode-queue { color: #e0e8e1; border: 1px solid #526055; background: transparent; }.podcast-expand { white-space: nowrap; }.podcast-delete { color: #aeb8af; }.podcast-delete:hover { color: #fff; }\n.podcast-episodes { padding: 0 18px 12px; }.podcast-episode { display: flex; align-items: center; gap: 10px; padding: 14px 0; border-top: 1px solid #303a31; }.podcast-episode > div { flex: 1; min-width: 0; }.podcast-episode strong { color: #f1f5f1; font-size: .81rem; line-height: 1.4; }.podcast-episode p { margin: 5px 0 0; color: #aab8ad; font-size: .68rem; }.episode-play { color: #102015; background: #1ed760; }.podcast-more { margin: 10px 0; padding: 9px 14px; border: 1px solid #526055; border-radius: 999px; color: #e0e8e1; background: transparent; font-size: .72rem; }.podcast-empty { display: grid; justify-items: center; gap: 10px; padding: 45px 20px; border: 1px dashed #465047; border-radius: 12px; text-align: center; }.podcast-empty > span { color: #1ed760; font-size: 2rem; }.podcast-empty p, .podcast-no-episodes { color: #aab8ad; }\n/* Persistent player */\n.main-area { padding-bottom: 110px; }.browser-player { position: fixed; z-index: 8; right: 0; bottom: 0; left: 242px; display: grid; grid-template-columns: minmax(170px, 1fr) minmax(230px, 1.2fr) minmax(130px, 1fr); align-items: center; gap: 22px; min-height: 84px; padding: 10px 28px; border-top: 1px solid #303b32; background: #111713f7; box-shadow: 0 -8px 30px #0005; backdrop-filter: blur(18px); }\n.browser-player-info { display: flex; align-items: center; gap: 12px; min-width: 0; }.browser-player-info > div { display: grid; gap: 5px; min-width: 0; }.browser-player-info strong, .browser-player-info small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }.browser-player-info strong { color: #fff; font-size: .77rem; }.browser-player-info small { color: #9ba99e; font-size: .68rem; }.browser-player-art { display: grid; place-items: center; flex: 0 0 48px; height: 48px; overflow: hidden; border-radius: 7px; color: #a4e7b5; background: #24432e; font-size: 1.4rem; }.browser-player-art img { width: 100%; height: 100%; object-fit: cover; }\n.player-center { display: grid; gap: 6px; min-width: 0; }.player-controls { display: flex; justify-content: center; align-items: center; gap: 15px; }.player-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }.player-play, .player-skip, .player-extra button { display: grid; place-items: center; padding: 0; border: 0; cursor: pointer; }.player-play { width: 34px; height: 34px; border-radius: 50%; color: #0e1a11; background: #f3f6f3; font-size: .8rem; }.player-play:hover:not(:disabled) { background: #1ed760; }.player-skip, .player-extra button { color: #b5c3b8; background: transparent; font-size: .9rem; }.player-skip span { margin-left: -3px; }.player-skip { display: flex; }.player-play:disabled, .player-skip:disabled { opacity: .35; cursor: default; }.player-progress { display: flex; align-items: center; gap: 9px; color: #a0ada2; font-size: .6rem; font-variant-numeric: tabular-nums; }.player-progress input { flex: 1; min-width: 0; }.browser-player input[type=range] { height: 4px; accent-color: #1ed760; cursor: pointer; }.player-extra { display: flex; justify-content: flex-end; align-items: center; gap: 10px; color: #9ba99e; font-size: .7rem; }.player-extra input { width: 80px; }.player-extra button { margin-left: 10px; font-size: 1.35rem; }\n.queue-row { grid-template-columns: 22px 24px 42px minmax(130px,1.45fr) minmax(90px,1fr) 42px 120px; }\n@media (max-width: 1080px) { .browser-player { left: 210px; padding-inline: 20px; } }\n@media (max-width: 760px) {\n  .main-area { padding-bottom: 165px; }.podcast-hero { padding: 23px; }.podcast-hero-icon { flex-basis: 65px; height: 65px; font-size: 2.5rem; }.podcast-form label small { display: block; margin: 5px 0 0; }.podcast-form-controls { flex-wrap: wrap; }.podcast-form input { flex-basis: 100%; }.podcast-header { grid-template-columns: 52px minmax(0,1fr) auto; gap: 10px; padding: 13px; }.podcast-art { width: 52px; height: 52px; }.podcast-expand { grid-column: 2; justify-self: start; }.podcast-delete { grid-column: 3; }.podcast-episodes { padding-inline: 13px; }.podcast-episode { flex-wrap: wrap; }.podcast-episode > div { flex-basis: 100%; }\n  .browser-player { left: 0; bottom: calc(64px + env(safe-area-inset-bottom)); grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px; min-height: 76px; padding: 9px 14px; }.browser-player-info { grid-column: 1; grid-row: 1; }.browser-player-art { flex-basis: 40px; height: 40px; }.player-center { display: contents; }.player-controls { grid-column: 2; grid-row: 1; }.player-progress { grid-column: 1 / -1; grid-row: 2; }.player-progress span { font-size: .58rem; }.player-extra { display: none; }.queue-row { grid-template-columns: 16px 37px minmax(80px,1fr) 98px; }.row-actions button { width: 23px; }\n}\n\n.podcast-art { overflow: hidden; }\n.podcast-art img { width: 100%; height: 100%; object-fit: cover; }\n\n/* Latest podcast episodes */\n.podcast-heading-actions { display: flex; align-items: center; gap: 18px; color: #9aa69c; font-size: .72rem; }\n.podcast-latest-link { border: 0; color: #7ce69b; background: transparent; font-size: .72rem; font-weight: 700; }\n.latest-heading { margin: 8px 0 42px; }.latest-heading p:last-child { line-height: 1.5; }\n.latest-toolbar { display: flex; align-items: end; justify-content: space-between; gap: 16px; margin-bottom: 16px; }.latest-toolbar h2 { margin: 6px 0 0; font-size: 1.3rem; }\n.latest-filter { padding: 9px 14px; border: 1px solid #465148; border-radius: 999px; color: #c1ccc3; background: #171d19; font-size: .7rem; white-space: nowrap; }.latest-filter.active { color: #a7f2bc; border-color: #3a8b51; background: #173421; }\n.latest-list { border-top: 1px solid #2d352e; }.latest-episode { display: flex; align-items: center; gap: 16px; min-height: 91px; padding: 14px 8px; border-bottom: 1px solid #2d352e; }.latest-episode:hover { background: #ffffff06; }.latest-art { display: grid; place-items: center; flex: 0 0 60px; height: 60px; overflow: hidden; border-radius: 8px; color: #b5ffcb; background: linear-gradient(135deg,#397c50,#1c3b28); font-size: 1.6rem; }.latest-art img { width: 100%; height: 100%; object-fit: cover; }.latest-copy { display: grid; flex: 1; min-width: 0; gap: 5px; }.latest-copy strong { color: #f5f8f5; font-size: .84rem; line-height: 1.35; overflow-wrap: anywhere; }.latest-show { color: #8be4a4; font-size: .67rem; font-weight: 700; }.latest-meta { color: #9aa99d; font-size: .67rem; }.listened-badge { display: inline-block; margin-left: 8px; color: #81dfa0; font-size: .65rem; font-weight: 700; white-space: nowrap; }.episode-actions { display: flex; align-items: center; gap: 8px; }.episode-icon-action, .episode-status { display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border: 1px solid #48564a; border-radius: 50%; color: #c4d2c7; background: transparent; font-size: 1rem; }.episode-status:hover, .episode-icon-action:hover { border-color: #86e6a1; color: #86e6a1; }.episode-status:disabled { opacity: .5; }.listened .latest-copy strong { color: #aeb8af; }\n@media (max-width: 760px) { .podcast-heading-actions { gap: 8px; flex-direction: column; align-items: end; }.latest-heading { align-items: flex-start; flex-direction: column; margin-bottom: 30px; }.latest-toolbar { align-items: center; }.latest-episode { flex-wrap: wrap; gap: 10px; }.latest-art { flex-basis: 48px; height: 48px; }.latest-copy { flex-basis: calc(100% - 60px); }.episode-actions { margin-left: 58px; }.latest-filter { font-size: .62rem; } }\n"] }]
    }], () => [], { webAudio: [{
            type: ViewChild,
            args: ['webAudio']
        }], onHistoryChange: [{
            type: HostListener,
            args: ['window:popstate']
        }], onGlobalKeydown: [{
            type: HostListener,
            args: ['document:keydown', ['$event']]
        }], onDocumentClick: [{
            type: HostListener,
            args: ['document:click', ['$event']]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 16 }); })();
