import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({ providedIn: 'root' })
export class ApiService {
    private http = inject(HttpClient)

    exchange(data: any) {
        return this.http.get<any>(
            `https://v6.exchangerate-api.com/v6/4aaa018895d0f729578358cb/pair/${data.base}/${data.target}`
        );
    }
    getHistory(today: string, lastmonth: string, currency: string) {
        return this.http.get<any>(
           `https://api.frankfurter.dev/v1/${lastmonth}..${today}?symbols=${currency}`
           
        );
    }
}
