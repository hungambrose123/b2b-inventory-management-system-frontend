import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { AuthService } from '../services/AuthService';

@Component({
    selector: 'sidebar',
    template: `
        <nav class="h-screen w-[40] sidebar">
            <img src="./logo/vecteezy_colorful-digital-technology-logo-design-personal.png" alt="logo" class="bg-white/80 bg-blend-multiply">
            <ul class="flex flex-col justify-between">
                <div class="w-full">
                    <li><a [routerLink]="['/dashboard/front-page']">Home</a></li>
                    <li><a [routerLink]="['/dashboard/product-page']">Products</a></li>
                </div>
                <li class="w-full"><a (click)="authService.logout()">Log out</a></li>
            </ul>
        </nav>
    `,
    imports: [RouterLink]
})

export class Sidebar{
    authService = inject(AuthService);
}