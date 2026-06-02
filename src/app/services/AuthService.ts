import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({providedIn: 'root'})
export class AuthService {
    router = inject(Router);
    logout(){
        this.router.navigate(['']);
    }
}