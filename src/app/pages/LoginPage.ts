import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'auth-login',
    template: `
        <main class="flex flex-col justify-center h-screen w-screen">
            <div class="border border-2 w-70 lg:w-[30vw] mx-auto p-3">
                <h1 class="text-md lg:text-xl text-center">Welcome back</h1>

                    <div class="my-1 flex flex-col gap-1">
                        <label for="username">Username</label>
                        <input name="username" id="username" [(ngModel)]="username"/>
                    </div>
                    <div class="my-1 flex flex-col gap-1">
                        <label for="password">Password</label>
                        <input name="password" id="password" [(ngModel)]="password"/>
                    </div>
                    <button (click)="login()">Login</button>

            </div>

        </main>
    `,
    imports: [FormsModule]
})

export class LoginPage {
    username = ""
    password = ""

    login(){
        alert(this.username+ " "+ this.password)
    }
}