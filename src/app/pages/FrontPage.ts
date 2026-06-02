import { Component, inject, OnInit, signal } from '@angular/core';
import { DateService } from '../services/DateService';

@Component({
    selector: 'front-page',
    template: `
        <main class="w-full h-full">
            <p>Current time: {{currentTime()}}</p>
        </main>
    `,
})

export class FrontPage{
    dateService = inject(DateService);
    currentTime = signal(this.dateService.getCurrentVietNamDate());
}