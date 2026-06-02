import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../components/Sidebar';

@Component({
    selector: 'dashboard-layout',
    template: `
        <main class="grid grid-cols-10">
            <sidebar class="col-span-2" />
            <router-outlet class="hidden"/>
        </main>
    `,
    imports: [RouterOutlet, Sidebar]
})

export class DashboardLayout implements OnInit {
    constructor() { }

    ngOnInit() { }
}