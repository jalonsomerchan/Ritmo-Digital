import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MusicApiService } from './music-api.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _c0 = () => [1, 2, 3];
const _forTrack0 = ($index, $item) => $item.value;
const _forTrack1 = ($index, $item) => $item.id;
function AlexaLogs_For_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const option_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", option_r1.value);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(option_r1.label);
} }
function AlexaLogs_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 10)(1, "p");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 16);
    i0.ɵɵlistener("click", function AlexaLogs_Conditional_21_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r2); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.load(!!ctx_r2.items().length)); });
    i0.ɵɵtext(4, "Reintentar");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.error());
} }
function AlexaLogs_For_24_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 21);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const log_r5 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(log_r5.error_code);
} }
function AlexaLogs_For_24_Conditional_18_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 25);
    i0.ɵɵelement(1, "span", 26)(2, "span", 27)(3, "span", 27);
    i0.ɵɵelementEnd();
} }
function AlexaLogs_For_24_Conditional_18_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 10)(1, "p");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 16);
    i0.ɵɵlistener("click", function AlexaLogs_For_24_Conditional_18_Conditional_2_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r6); const log_r5 = i0.ɵɵnextContext(2).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.toggleDetail(log_r5.id)); });
    i0.ɵɵtext(4, "Reintentar");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.detailError());
} }
function AlexaLogs_For_24_Conditional_18_Conditional_3_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No hay respuesta registrada.");
    i0.ɵɵelementEnd();
} }
function AlexaLogs_For_24_Conditional_18_Conditional_3_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "pre", 30);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "json");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const entry_r7 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, entry_r7.response_json));
} }
function AlexaLogs_For_24_Conditional_18_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "dl")(1, "div")(2, "dt");
    i0.ɵɵtext(3, "ID de petici\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "dd");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "div")(7, "dt");
    i0.ɵɵtext(8, "Finalizaci\u00F3n (UTC)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "dd");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div")(12, "dt");
    i0.ɵɵtext(13, "Respuesta generada");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "dd");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "div", 28)(17, "section")(18, "h2");
    i0.ɵɵtext(19, "Petici\u00F3n JSON");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "pre", 29);
    i0.ɵɵtext(21);
    i0.ɵɵpipe(22, "json");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "section")(24, "h2");
    i0.ɵɵtext(25, "Respuesta JSON");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(26, AlexaLogs_For_24_Conditional_18_Conditional_3_Conditional_26_Template, 2, 0, "p")(27, AlexaLogs_For_24_Conditional_18_Conditional_3_Conditional_27_Template, 3, 3, "pre", 30);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const entry_r7 = ctx;
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(entry_r7.request_id || "Sin ID");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(entry_r7.completed_at || "Pendiente");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(entry_r7.has_response ? "S\u00ED" : "No");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(22, 5, entry_r7.request_json));
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(entry_r7.response_json === null ? 26 : 27);
} }
function AlexaLogs_For_24_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 24);
    i0.ɵɵconditionalCreate(1, AlexaLogs_For_24_Conditional_18_Conditional_1_Template, 4, 0, "div", 25)(2, AlexaLogs_For_24_Conditional_18_Conditional_2_Template, 5, 1, "div", 10)(3, AlexaLogs_For_24_Conditional_18_Conditional_3_Template, 28, 7);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_11_0;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.detailLoading() ? 1 : ctx_r2.detailError() ? 2 : (tmp_11_0 = ctx_r2.detail()) ? 3 : -1, tmp_11_0);
} }
function AlexaLogs_For_24_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 12)(1, "button", 17);
    i0.ɵɵlistener("click", function AlexaLogs_For_24_Template_button_click_1_listener() { const log_r5 = i0.ɵɵrestoreView(_r4).$implicit; const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.toggleDetail(log_r5.id)); });
    i0.ɵɵelementStart(2, "span", 18)(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "span", 19)(10, "span", 20);
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "small");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(14, AlexaLogs_For_24_Conditional_14_Template, 2, 1, "small", 21);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "span", 22);
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "div", 23);
    i0.ɵɵconditionalCreate(18, AlexaLogs_For_24_Conditional_18_Template, 4, 1, "div", 24);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const log_r5 = ctx.$implicit;
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-expanded", ctx_r2.selectedId() === log_r5.id)("aria-controls", "log-detail-" + log_r5.id);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(log_r5.intent_name || log_r5.request_type || "Petici\u00F3n sin tipo");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate3("#", log_r5.id, " \u00B7 ", log_r5.http_method, " \u00B7 ", log_r5.received_at, " UTC");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(log_r5.request_type || "Tipo desconocido");
    i0.ɵɵadvance(2);
    i0.ɵɵclassMap("log-status status-" + log_r5.status);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.statusLabel(log_r5.status));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("HTTP ", log_r5.http_status ?? "\u2014", " \u00B7 ", log_r5.duration_ms === null ? "Duraci\u00F3n pendiente" : log_r5.duration_ms + " ms");
    i0.ɵɵadvance();
    i0.ɵɵconditional(log_r5.error_code ? 14 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.selectedId() === log_r5.id ? "\u2212" : "+");
    i0.ɵɵadvance();
    i0.ɵɵproperty("id", "log-detail-" + log_r5.id)("hidden", ctx_r2.selectedId() !== log_r5.id);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.selectedId() === log_r5.id ? 18 : -1);
} }
function AlexaLogs_Conditional_25_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 31)(1, "div");
    i0.ɵɵelement(2, "span", 32)(3, "span", 26)(4, "span", 33);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "span", 34);
    i0.ɵɵelementEnd();
} }
function AlexaLogs_Conditional_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 13);
    i0.ɵɵrepeaterCreate(1, AlexaLogs_Conditional_25_For_2_Template, 6, 0, "div", 31, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵrepeater(i0.ɵɵpureFunction0(0, _c0));
} }
function AlexaLogs_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 14)(1, "h2");
    i0.ɵɵtext(2, "No hay registros para mostrar.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r2.status() ? "Prueba con otro estado." : "Las pr\u00F3ximas peticiones de tu cuenta Alexa aparecer\u00E1n aqu\u00ED.");
} }
function AlexaLogs_Conditional_27_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 35);
    i0.ɵɵlistener("click", function AlexaLogs_Conditional_27_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r8); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.load(true)); });
    i0.ɵɵtext(1, "Cargar registros anteriores \u2193");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r2.loading());
} }
export class AlexaLogs {
    api = inject(MusicApiService);
    items = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    status = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "status" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    loaded = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loaded" }] : /* istanbul ignore next */ []));
    error = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    nextId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "nextId" }] : /* istanbul ignore next */ []));
    selectedId = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selectedId" }] : /* istanbul ignore next */ []));
    detail = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detail" }] : /* istanbul ignore next */ []));
    detailLoading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detailLoading" }] : /* istanbul ignore next */ []));
    detailError = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "detailError" }] : /* istanbul ignore next */ []));
    statuses = [
        { value: '', label: 'Todos los estados' },
        { value: 'responded', label: 'Con respuesta' },
        { value: 'error', label: 'Error' },
        { value: 'pending', label: 'Pendiente' },
        { value: 'no_response', label: 'Sin respuesta' },
    ];
    requestId = 0;
    detailRequestId = 0;
    constructor() { void this.load(); }
    ngOnDestroy() { this.requestId++; this.detailRequestId++; }
    async filter(value) {
        this.status.set(value);
        await this.load();
    }
    async load(more = false) {
        if (more && (this.loading() || !this.nextId()))
            return;
        const requestId = ++this.requestId;
        const before = more ? this.nextId() : null;
        this.loading.set(true);
        this.error.set('');
        if (!more) {
            this.items.set([]);
            this.loaded.set(false);
            this.nextId.set(null);
            this.selectedId.set(null);
            this.detail.set(null);
            this.detailRequestId++;
        }
        try {
            const result = await this.api.getAlexaLogs(this.status(), before);
            if (requestId !== this.requestId)
                return;
            this.items.update(items => more ? [...items, ...result.items] : result.items);
            this.nextId.set(result.next_before_id);
            this.loaded.set(true);
        }
        catch (error) {
            if (requestId === this.requestId)
                this.error.set(this.message(error));
        }
        finally {
            if (requestId === this.requestId)
                this.loading.set(false);
        }
    }
    async toggleDetail(id) {
        const requestId = ++this.detailRequestId;
        if (this.selectedId() === id && !this.detailError()) {
            this.selectedId.set(null);
            return;
        }
        this.selectedId.set(id);
        this.detail.set(null);
        this.detailError.set('');
        this.detailLoading.set(true);
        try {
            const detail = await this.api.getAlexaLog(id);
            if (requestId === this.detailRequestId)
                this.detail.set(detail);
        }
        catch (error) {
            if (requestId === this.detailRequestId)
                this.detailError.set(this.message(error));
        }
        finally {
            if (requestId === this.detailRequestId)
                this.detailLoading.set(false);
        }
    }
    statusLabel(status) {
        return this.statuses.find(item => item.value === status)?.label ?? status;
    }
    message(error) {
        const body = error?.error;
        return body?.message ?? (error instanceof Error ? error.message : 'No se pudieron cargar los registros. Inténtalo de nuevo.');
    }
    static ɵfac = function AlexaLogs_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AlexaLogs)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AlexaLogs, selectors: [["app-alexa-logs"]], decls: 28, vars: 7, consts: [["aria-labelledby", "logs-title"], [1, "logs-heading"], [1, "eyebrow"], ["id", "logs-title"], ["type", "button", 3, "click", "disabled"], [1, "logs-toolbar"], ["for", "log-status"], ["id", "log-status", 3, "ngModelChange", "ngModel"], [3, "value"], [1, "logs-note"], ["role", "alert", 1, "logs-error"], [1, "logs-list"], [1, "log-card"], ["role", "status", "aria-label", "Cargando registros", 1, "logs-list", "logs-skeleton-list"], ["role", "status", 1, "logs-empty"], ["type", "button", 1, "logs-more", 3, "disabled"], ["type", "button", 3, "click"], ["type", "button", 1, "log-summary", 3, "click"], [1, "log-identity"], [1, "log-result"], [1, "log-status"], [1, "error-code"], ["aria-hidden", "true"], [3, "id", "hidden"], [1, "log-detail"], ["role", "status", "aria-label", "Cargando detalle", 1, "log-detail-skeleton"], [1, "log-skeleton", "log-skeleton-line"], [1, "log-skeleton", "log-skeleton-payload"], [1, "log-payloads"], ["tabindex", "0", "aria-label", "JSON de petici\u00F3n"], ["tabindex", "0", "aria-label", "JSON de respuesta"], [1, "log-card", "log-skeleton-card"], [1, "log-skeleton", "log-skeleton-title"], [1, "log-skeleton", "log-skeleton-line", "short"], [1, "log-skeleton", "log-skeleton-badge"], ["type", "button", 1, "logs-more", 3, "click", "disabled"]], template: function AlexaLogs_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "header", 1)(2, "div")(3, "p", 2);
            i0.ɵɵtext(4, "ALEXA \u00B7 REGISTRO DE PETICIONES");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h1", 3);
            i0.ɵɵtext(6, "Logs de Alexa");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p");
            i0.ɵɵtext(8, "Consulta las peticiones y respuestas de tu cuenta Alexa vinculada, de m\u00E1s reciente a m\u00E1s antigua.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "button", 4);
            i0.ɵɵlistener("click", function AlexaLogs_Template_button_click_9_listener() { return ctx.load(); });
            i0.ɵɵtext(10, "\u21BB Actualizar");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "div", 5)(12, "label", 6);
            i0.ɵɵtext(13, "Estado");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "select", 7);
            i0.ɵɵcontrolCreate();
            i0.ɵɵlistener("ngModelChange", function AlexaLogs_Template_select_ngModelChange_14_listener($event) { return ctx.filter($event); });
            i0.ɵɵrepeaterCreate(15, AlexaLogs_For_16_Template, 2, 2, "option", 8, _forTrack0);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "span");
            i0.ɵɵtext(18);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "p", 9);
            i0.ɵɵtext(20, "Los registros sin una cuenta Alexa identificable no aparecen aqu\u00ED. \u00ABCon respuesta\u00BB indica que el servidor gener\u00F3 una respuesta; no confirma que Alexa la recibiera.");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(21, AlexaLogs_Conditional_21_Template, 5, 1, "div", 10);
            i0.ɵɵelementStart(22, "div", 11);
            i0.ɵɵrepeaterCreate(23, AlexaLogs_For_24_Template, 19, 17, "article", 12, _forTrack1);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(25, AlexaLogs_Conditional_25_Template, 3, 1, "div", 13)(26, AlexaLogs_Conditional_26_Template, 5, 1, "div", 14);
            i0.ɵɵconditionalCreate(27, AlexaLogs_Conditional_27_Template, 2, 1, "button", 15);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("disabled", ctx.loading());
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngModel", ctx.status());
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.statuses);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1("", ctx.items().length, " registros cargados \u00B7 Fechas en UTC");
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.error() ? 21 : -1);
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-busy", ctx.loading());
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.items());
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.loading() ? 25 : ctx.loaded() && !ctx.items().length ? 26 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.nextId() ? 27 : -1);
        } }, dependencies: [FormsModule, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgModel, JsonPipe], styles: ["[_nghost-%COMP%] { display: block; min-width: 0; }\nbutton[_ngcontent-%COMP%], select[_ngcontent-%COMP%] { font: inherit; }\nbutton[_ngcontent-%COMP%] { cursor: pointer; min-height: 44px; padding: 10px 17px; border: 1px solid #414941; border-radius: 22px; color: #f7f7f7; background: #202620; }\nbutton[_ngcontent-%COMP%]:hover { background: #2e382e; }\nbutton[_ngcontent-%COMP%]:disabled { cursor: default; opacity: .5; }\n.logs-heading[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin: 10px 0 28px; }\n.eyebrow[_ngcontent-%COMP%] { color: #9eafa2; font-size: .65rem; font-weight: 750; letter-spacing: .13em; }\nh1[_ngcontent-%COMP%] { margin: 10px 0; font-size: clamp(2rem, 5vw, 3rem); letter-spacing: -.05em; }\n.logs-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]:not(.eyebrow), .logs-note[_ngcontent-%COMP%] { color: #a7b1a9; font-size: .8rem; line-height: 1.65; }\n.logs-heading[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { flex-shrink: 0; }\n.logs-toolbar[_ngcontent-%COMP%] { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: .8rem; }\nselect[_ngcontent-%COMP%] { min-height: 44px; max-width: 100%; padding: 8px 30px 8px 12px; border: 1px solid #414941; border-radius: 7px; color: #fff; background: #1b211c; }\nselect[_ngcontent-%COMP%]:focus-visible { outline: 3px solid #1ed760; outline-offset: 3px; }\n.logs-toolbar[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { margin-left: auto; color: #a7b1a9; font-size: .7rem; }\n.logs-note[_ngcontent-%COMP%] { margin: 18px 0; font-size: .7rem; }\n.logs-list[_ngcontent-%COMP%] { display: grid; gap: 10px; }\n.log-card[_ngcontent-%COMP%] { min-width: 0; border: 1px solid #303930; border-radius: 12px; overflow: hidden; background: #151a16; }\n.log-summary[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 18px; width: 100%; padding: 18px; border: 0; border-radius: 0; background: transparent; text-align: left; }\n.log-summary[_ngcontent-%COMP%]:focus-visible { outline-offset: -3px; }\n.log-identity[_ngcontent-%COMP%] { flex: 1; min-width: 0; }\n.log-identity[_ngcontent-%COMP%], .log-result[_ngcontent-%COMP%] { display: grid; gap: 7px; }\n.log-identity[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: .86rem; overflow-wrap: anywhere; }\n.log-summary[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #a7b1a9; font-size: .68rem; overflow-wrap: anywhere; }\n.log-result[_ngcontent-%COMP%] { justify-items: end; max-width: 45%; text-align: right; }\n.log-status[_ngcontent-%COMP%] { padding: 5px 9px; border-radius: 20px; color: #b5c6ff; background: #29334c; font-size: .67rem; font-weight: 700; }\n.status-responded[_ngcontent-%COMP%] { color: #8df0a9; background: #163c24; }\n.status-error[_ngcontent-%COMP%], .status-no_response[_ngcontent-%COMP%] { color: #ffaba5; background: #482625; }\n.status-pending[_ngcontent-%COMP%] { color: #f4d78d; background: #403722; }\n.log-summary[_ngcontent-%COMP%]   .error-code[_ngcontent-%COMP%], .logs-error[_ngcontent-%COMP%] { color: #ffaba5; }\n.logs-error[_ngcontent-%COMP%] { margin: 18px 0; padding: 15px; border: 1px solid #6c3632; border-radius: 10px; font-size: .8rem; overflow-wrap: anywhere; }\n.log-detail[_ngcontent-%COMP%] { padding: 0 18px 18px; border-top: 1px solid #303930; }\ndl[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 20px; font-size: .72rem; }\ndl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { min-width: 0; } dt[_ngcontent-%COMP%] { color: #9eafa2; } dd[_ngcontent-%COMP%] { margin: 7px 0 0; overflow-wrap: anywhere; }\n.log-payloads[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }\n.log-payloads[_ngcontent-%COMP%]   section[_ngcontent-%COMP%] { min-width: 0; } h2[_ngcontent-%COMP%] { font-size: .9rem; }\n.log-payloads[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { font-size: .8rem; color: #a7b1a9; }\npre[_ngcontent-%COMP%] { max-height: 460px; overflow: auto; padding: 15px; border: 1px solid #303930; border-radius: 8px; color: #d3e4d7; background: #090e0a; font-size: .7rem; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }\n.logs-empty[_ngcontent-%COMP%] { padding: 35px 10px; color: #a7b1a9; text-align: center; font-size: .8rem; }\n.logs-more[_ngcontent-%COMP%] { display: block; margin: 22px auto; }\n.logs-skeleton-list[_ngcontent-%COMP%] { margin-top: 10px; }\n.log-skeleton-card[_ngcontent-%COMP%] { display: flex; justify-content: space-between; gap: 18px; padding: 18px; }\n.log-skeleton-card[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { display: grid; flex: 1; gap: 9px; }\n.log-skeleton[_ngcontent-%COMP%] { display: block; border-radius: 6px; background: linear-gradient(100deg, #202520 20%, #343b34 38%, #202520 56%); background-size: 220% 100%; animation: _ngcontent-%COMP%_log-shimmer 1.35s ease-in-out infinite; }\n.log-skeleton-title[_ngcontent-%COMP%] { width: min(45%, 220px); height: 15px; }\n.log-skeleton-line[_ngcontent-%COMP%] { width: min(60%, 300px); height: 10px; }\n.log-skeleton-line.short[_ngcontent-%COMP%] { width: min(30%, 150px); }\n.log-skeleton-badge[_ngcontent-%COMP%] { width: 75px; height: 27px; border-radius: 20px; }\n.log-detail-skeleton[_ngcontent-%COMP%] { display: grid; gap: 12px; padding-top: 18px; }\n.log-skeleton-payload[_ngcontent-%COMP%] { width: 100%; height: 90px; }\n@keyframes _ngcontent-%COMP%_log-shimmer { to { background-position-x: -220%; } }\n@media (prefers-reduced-motion: reduce) { .log-skeleton[_ngcontent-%COMP%] { animation: none; } }\n@media (max-width: 760px) {\n  .logs-heading[_ngcontent-%COMP%] { align-items: flex-start; flex-direction: column; gap: 10px; }\n  .logs-toolbar[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { flex-basis: 100%; margin-left: 0; }\n  .log-summary[_ngcontent-%COMP%] { gap: 10px; padding: 14px 10px; }\n  .log-detail[_ngcontent-%COMP%] { padding-inline: 10px; }\n  .log-payloads[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AlexaLogs, [{
        type: Component,
        args: [{ selector: 'app-alexa-logs', imports: [FormsModule, JsonPipe], template: "<section aria-labelledby=\"logs-title\">\n  <header class=\"logs-heading\">\n    <div><p class=\"eyebrow\">ALEXA \u00B7 REGISTRO DE PETICIONES</p><h1 id=\"logs-title\">Logs de Alexa</h1><p>Consulta las peticiones y respuestas de tu cuenta Alexa vinculada, de m\u00E1s reciente a m\u00E1s antigua.</p></div>\n    <button type=\"button\" (click)=\"load()\" [disabled]=\"loading()\">\u21BB Actualizar</button>\n  </header>\n  <div class=\"logs-toolbar\">\n    <label for=\"log-status\">Estado</label>\n    <select id=\"log-status\" [ngModel]=\"status()\" (ngModelChange)=\"filter($event)\">\n      @for (option of statuses; track option.value) { <option [value]=\"option.value\">{{ option.label }}</option> }\n    </select>\n    <span>{{ items().length }} registros cargados \u00B7 Fechas en UTC</span>\n  </div>\n  <p class=\"logs-note\">Los registros sin una cuenta Alexa identificable no aparecen aqu\u00ED. \u00ABCon respuesta\u00BB indica que el servidor gener\u00F3 una respuesta; no confirma que Alexa la recibiera.</p>\n  @if (error()) { <div class=\"logs-error\" role=\"alert\"><p>{{ error() }}</p><button type=\"button\" (click)=\"load(!!items().length)\">Reintentar</button></div> }\n  <div class=\"logs-list\" [attr.aria-busy]=\"loading()\">\n    @for (log of items(); track log.id) {\n      <article class=\"log-card\">\n        <button type=\"button\" class=\"log-summary\" (click)=\"toggleDetail(log.id)\" [attr.aria-expanded]=\"selectedId() === log.id\" [attr.aria-controls]=\"'log-detail-' + log.id\">\n          <span class=\"log-identity\"><strong>{{ log.intent_name || log.request_type || 'Petici\u00F3n sin tipo' }}</strong><small>#{{ log.id }} \u00B7 {{ log.http_method }} \u00B7 {{ log.received_at }} UTC</small><small>{{ log.request_type || 'Tipo desconocido' }}</small></span>\n          <span class=\"log-result\"><span class=\"log-status\" [class]=\"'log-status status-' + log.status\">{{ statusLabel(log.status) }}</span><small>HTTP {{ log.http_status ?? '\u2014' }} \u00B7 {{ log.duration_ms === null ? 'Duraci\u00F3n pendiente' : log.duration_ms + ' ms' }}</small>@if (log.error_code) { <small class=\"error-code\">{{ log.error_code }}</small> }</span>\n          <span aria-hidden=\"true\">{{ selectedId() === log.id ? '\u2212' : '+' }}</span>\n        </button>\n        <div [id]=\"'log-detail-' + log.id\" [hidden]=\"selectedId() !== log.id\">\n          @if (selectedId() === log.id) {\n            <div class=\"log-detail\">\n              @if (detailLoading()) { <div class=\"log-detail-skeleton\" role=\"status\" aria-label=\"Cargando detalle\"><span class=\"log-skeleton log-skeleton-line\"></span><span class=\"log-skeleton log-skeleton-payload\"></span><span class=\"log-skeleton log-skeleton-payload\"></span></div> }\n              @else if (detailError()) { <div class=\"logs-error\" role=\"alert\"><p>{{ detailError() }}</p><button type=\"button\" (click)=\"toggleDetail(log.id)\">Reintentar</button></div> }\n              @else if (detail(); as entry) {\n                <dl><div><dt>ID de petici\u00F3n</dt><dd>{{ entry.request_id || 'Sin ID' }}</dd></div><div><dt>Finalizaci\u00F3n (UTC)</dt><dd>{{ entry.completed_at || 'Pendiente' }}</dd></div><div><dt>Respuesta generada</dt><dd>{{ entry.has_response ? 'S\u00ED' : 'No' }}</dd></div></dl>\n                <div class=\"log-payloads\"><section><h2>Petici\u00F3n JSON</h2><pre tabindex=\"0\" aria-label=\"JSON de petici\u00F3n\">{{ entry.request_json | json }}</pre></section><section><h2>Respuesta JSON</h2>@if (entry.response_json === null) { <p>No hay respuesta registrada.</p> } @else { <pre tabindex=\"0\" aria-label=\"JSON de respuesta\">{{ entry.response_json | json }}</pre> }</section></div>\n              }\n            </div>\n          }\n        </div>\n      </article>\n    }\n  </div>\n  @if (loading()) { <div class=\"logs-list logs-skeleton-list\" role=\"status\" aria-label=\"Cargando registros\">@for (placeholder of [1, 2, 3]; track placeholder) { <div class=\"log-card log-skeleton-card\"><div><span class=\"log-skeleton log-skeleton-title\"></span><span class=\"log-skeleton log-skeleton-line\"></span><span class=\"log-skeleton log-skeleton-line short\"></span></div><span class=\"log-skeleton log-skeleton-badge\"></span></div> }</div> }\n  @else if (loaded() && !items().length) { <div class=\"logs-empty\" role=\"status\"><h2>No hay registros para mostrar.</h2><p>{{ status() ? 'Prueba con otro estado.' : 'Las pr\u00F3ximas peticiones de tu cuenta Alexa aparecer\u00E1n aqu\u00ED.' }}</p></div> }\n  @if (nextId()) { <button class=\"logs-more\" type=\"button\" (click)=\"load(true)\" [disabled]=\"loading()\">Cargar registros anteriores \u2193</button> }\n</section>\n", styles: [":host { display: block; min-width: 0; }\nbutton, select { font: inherit; }\nbutton { cursor: pointer; min-height: 44px; padding: 10px 17px; border: 1px solid #414941; border-radius: 22px; color: #f7f7f7; background: #202620; }\nbutton:hover { background: #2e382e; }\nbutton:disabled { cursor: default; opacity: .5; }\n.logs-heading { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin: 10px 0 28px; }\n.eyebrow { color: #9eafa2; font-size: .65rem; font-weight: 750; letter-spacing: .13em; }\nh1 { margin: 10px 0; font-size: clamp(2rem, 5vw, 3rem); letter-spacing: -.05em; }\n.logs-heading p:not(.eyebrow), .logs-note { color: #a7b1a9; font-size: .8rem; line-height: 1.65; }\n.logs-heading button { flex-shrink: 0; }\n.logs-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: .8rem; }\nselect { min-height: 44px; max-width: 100%; padding: 8px 30px 8px 12px; border: 1px solid #414941; border-radius: 7px; color: #fff; background: #1b211c; }\nselect:focus-visible { outline: 3px solid #1ed760; outline-offset: 3px; }\n.logs-toolbar > span { margin-left: auto; color: #a7b1a9; font-size: .7rem; }\n.logs-note { margin: 18px 0; font-size: .7rem; }\n.logs-list { display: grid; gap: 10px; }\n.log-card { min-width: 0; border: 1px solid #303930; border-radius: 12px; overflow: hidden; background: #151a16; }\n.log-summary { display: flex; align-items: center; gap: 18px; width: 100%; padding: 18px; border: 0; border-radius: 0; background: transparent; text-align: left; }\n.log-summary:focus-visible { outline-offset: -3px; }\n.log-identity { flex: 1; min-width: 0; }\n.log-identity, .log-result { display: grid; gap: 7px; }\n.log-identity strong { font-size: .86rem; overflow-wrap: anywhere; }\n.log-summary small { color: #a7b1a9; font-size: .68rem; overflow-wrap: anywhere; }\n.log-result { justify-items: end; max-width: 45%; text-align: right; }\n.log-status { padding: 5px 9px; border-radius: 20px; color: #b5c6ff; background: #29334c; font-size: .67rem; font-weight: 700; }\n.status-responded { color: #8df0a9; background: #163c24; }\n.status-error, .status-no_response { color: #ffaba5; background: #482625; }\n.status-pending { color: #f4d78d; background: #403722; }\n.log-summary .error-code, .logs-error { color: #ffaba5; }\n.logs-error { margin: 18px 0; padding: 15px; border: 1px solid #6c3632; border-radius: 10px; font-size: .8rem; overflow-wrap: anywhere; }\n.log-detail { padding: 0 18px 18px; border-top: 1px solid #303930; }\ndl { display: flex; flex-wrap: wrap; gap: 20px; font-size: .72rem; }\ndl > div { min-width: 0; } dt { color: #9eafa2; } dd { margin: 7px 0 0; overflow-wrap: anywhere; }\n.log-payloads { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }\n.log-payloads section { min-width: 0; } h2 { font-size: .9rem; }\n.log-payloads p { font-size: .8rem; color: #a7b1a9; }\npre { max-height: 460px; overflow: auto; padding: 15px; border: 1px solid #303930; border-radius: 8px; color: #d3e4d7; background: #090e0a; font-size: .7rem; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }\n.logs-empty { padding: 35px 10px; color: #a7b1a9; text-align: center; font-size: .8rem; }\n.logs-more { display: block; margin: 22px auto; }\n.logs-skeleton-list { margin-top: 10px; }\n.log-skeleton-card { display: flex; justify-content: space-between; gap: 18px; padding: 18px; }\n.log-skeleton-card > div { display: grid; flex: 1; gap: 9px; }\n.log-skeleton { display: block; border-radius: 6px; background: linear-gradient(100deg, #202520 20%, #343b34 38%, #202520 56%); background-size: 220% 100%; animation: log-shimmer 1.35s ease-in-out infinite; }\n.log-skeleton-title { width: min(45%, 220px); height: 15px; }\n.log-skeleton-line { width: min(60%, 300px); height: 10px; }\n.log-skeleton-line.short { width: min(30%, 150px); }\n.log-skeleton-badge { width: 75px; height: 27px; border-radius: 20px; }\n.log-detail-skeleton { display: grid; gap: 12px; padding-top: 18px; }\n.log-skeleton-payload { width: 100%; height: 90px; }\n@keyframes log-shimmer { to { background-position-x: -220%; } }\n@media (prefers-reduced-motion: reduce) { .log-skeleton { animation: none; } }\n@media (max-width: 760px) {\n  .logs-heading { align-items: flex-start; flex-direction: column; gap: 10px; }\n  .logs-toolbar > span { flex-basis: 100%; margin-left: 0; }\n  .log-summary { gap: 10px; padding: 14px 10px; }\n  .log-detail { padding-inline: 10px; }\n  .log-payloads { grid-template-columns: 1fr; }\n}\n"] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AlexaLogs, { className: "AlexaLogs", filePath: "src/app/alexa-logs.ts", lineNumber: 12 }); })();
