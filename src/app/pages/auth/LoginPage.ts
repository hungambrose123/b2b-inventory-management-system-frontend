import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
    selector: 'auth-login',
    template: `
        <main class="flex flex-col justify-center h-screen w-screen">
            <div class="border border-2 rounded w-70 lg:w-[30vw] mx-auto p-3">
                <h1 class="text-md lg:text-xl text-center">Welcome back</h1>
                <form [formGroup]="loginForm">
                    <div class="my-1 flex flex-col gap-1">
                        <label for="username">Username</label>
                        <input type="text" name="username" id="username" formControlName="username" required/>
                        @if (username?.invalid && (username?.dirty || username?.touched)){
                            @if (username?.hasError('required')){
                                <p class="text-red-500">Username is required.</p>
                            }
                            @if (username?.hasError('minlength')){
                                <p class="text-red-500">Username must have at least 3 characters.</p>
                            }
                            
                        }
                    </div>
                    <div class="my-1 flex flex-col gap-1">
                        <label for="password">Password</label>
                        <input type="password" name="password" id="password" formControlName="password" required/>
                         @if (password?.invalid && (password?.dirty || password?.touched)){
                            @if (password?.hasError('required')){
                                <p class="text-red-500">Password is required.</p>
                            }
                            @if (password?.hasError('minlength')){
                                <p class="text-red-500">Password must have at least 3 characters.</p>
                            }
                            
                        }
                    </div>
                    <button (click)="login()">Login</button>
                </form>
            </div>

        </main>
    `,
    imports: [ReactiveFormsModule]
})

export class LoginPage {
    router = inject(Router);
    loginForm = new FormGroup({
        username: new FormControl('', [
            Validators.required,
            Validators.minLength(3),
        ]),
        password: new FormControl('', [
            Validators.required,
            Validators.minLength(3),
        ]),
    });

    get username(){
        return this.loginForm.get('username');
    }
    get password(){
        return this.loginForm.get('password');
    }

    login(){
        // alert(this.username + " "+ this.password )
        this.router.navigate(['/dashboard/front-page']);
    }
}