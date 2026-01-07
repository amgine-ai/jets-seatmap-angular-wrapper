import * as i0 from '@angular/core';
import { OnChanges, AfterViewInit, OnDestroy, EventEmitter, SimpleChanges } from '@angular/core';

declare class SeatmapAngularLibService {
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<SeatmapAngularLibService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<SeatmapAngularLibService>;
}

declare class SeatmapAngularLibComponent implements OnChanges, AfterViewInit, OnDestroy {
    flight: {};
    config: {};
    availability: any[];
    passengers: any[];
    currentDeckIndex: number;
    onSeatMapInited: EventEmitter<any>;
    onSeatSelected: EventEmitter<any>;
    onSeatUnselected: EventEmitter<any>;
    onTooltipRequested: EventEmitter<any>;
    onLayoutUpdated: EventEmitter<any>;
    rootId: string;
    ngOnChanges(changes: SimpleChanges): void;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    private render;
    static ɵfac: i0.ɵɵFactoryDeclaration<SeatmapAngularLibComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SeatmapAngularLibComponent, "seatmap", never, { "flight": { "alias": "flight"; "required": false; }; "config": { "alias": "config"; "required": false; }; "availability": { "alias": "availability"; "required": false; }; "passengers": { "alias": "passengers"; "required": false; }; "currentDeckIndex": { "alias": "currentDeckIndex"; "required": false; }; }, { "onSeatMapInited": "onSeatMapInited"; "onSeatSelected": "onSeatSelected"; "onSeatUnselected": "onSeatUnselected"; "onTooltipRequested": "onTooltipRequested"; "onLayoutUpdated": "onLayoutUpdated"; }, never, never, false, never>;
}

declare class SeatmapAngularLibModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<SeatmapAngularLibModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<SeatmapAngularLibModule, [typeof SeatmapAngularLibComponent], never, [typeof SeatmapAngularLibComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<SeatmapAngularLibModule>;
}

export { SeatmapAngularLibComponent, SeatmapAngularLibModule, SeatmapAngularLibService };
