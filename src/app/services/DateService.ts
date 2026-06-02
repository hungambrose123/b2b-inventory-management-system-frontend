import { Injectable } from '@angular/core';

@Injectable({providedIn: 'root'})
export class DateService {
    constructor() { }
    getCurrentDate(){
        return Date.now();
    }
    getCurrentVietNamDate(){
        return new Intl.DateTimeFormat('vi-VN', 
            {year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute:'numeric', second: 'numeric'})
            .format(Date.now());
    }
}