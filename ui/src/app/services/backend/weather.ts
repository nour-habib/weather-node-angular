import { Injectable, inject, } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { History } from '../../models/history';


@Injectable({
  providedIn: 'root',
})
export class Weather 
{

  private readonly baseURL = 'http://localhost:8000';
  httpClient = inject(HttpClient);

  constructor()
  {}

  saveWeatherData(history: History): Observable<void>
  {
    const url = this.baseURL + `/save`;
    console.log('requesting:', JSON.stringify(url));

    return this.httpClient.post<void>(url, history);

  }

  delete(id: number): Observable<void>
  {
    const url = this.baseURL + `/delete`;
    
    return this.httpClient.post<void>(url, { id });
  }

  edit(id: number, note: string): Observable<void>
  {
    const url = this.baseURL + `/update`;

    return this.httpClient.post<void>(url, { id, note });
  }

  getSavedData(): Observable<History[]>
  {
    const url = this.baseURL + `/weather/data`;
    //console.log('requesting:', JSON.stringify(url));

    return this.httpClient.get<History[]>(url);

  }

  exportData(format: string): Observable<Blob>
  {
    const url = this.baseURL + `/export`;
    
    return this.httpClient.post(url, { format }, { responseType: 'blob' });
  }


  
}
