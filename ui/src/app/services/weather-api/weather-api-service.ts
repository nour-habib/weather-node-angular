import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { City } from '../../models/city';
import { map, Observable, switchMap } from 'rxjs';
import { History } from '../../models/history';

@Injectable({
  providedIn: 'root',
})
export class WeatherApiService 
{

  private locationURL = "https://geocoding-api.open-meteo.com/v1/search";
  private forecastURL = "https://api.open-meteo.com/v1/forecast";// weahter api url
  private historyURL = "https://archive-api.open-meteo.com/v1/archive";

  httpClient = inject(HttpClient);

  //1) use locationURl to get city's coordinates (long and lat)
  //2) use coordinates 1 to enter into the forecastURL
  //3) enter dates into the forecast endpoint

  constructor(){}


  //gets the city's weather
  getHistory(city: string, fromDate?: string, toDate?: string): Observable<History>
  {

    //const url = `${this.forecastURL}?latitude=${latitude}&longitude=${longitude}&start_date=${fromDate}&end_date=${toDate}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

    return this.getCoordinates(city).pipe(
      switchMap((city_obj) => {
          let params = new URLSearchParams({
            latitude: city_obj.latitude,
            longitude: city_obj.longitude,
            daily: 'temperature_2m_max,temperature_2m_min,temperature_2m_mean',
            timezone: 'auto',
          });

          if (fromDate && toDate)
          {
            params.set('start_date', fromDate);
            params.set('end_date', toDate);
          }
          else
          {
            params.set('forecast_days', '1');
          }

          return this.httpClient.get<any>(`${this.forecastURL}?${params}`).pipe(
            map((data): History => ({
              city: city_obj.city,
              country: city_obj.country,
              latitude: city_obj.latitude,
              longitude: city_obj.longitude,
              dates: data.daily.time,
              max_temp: data.daily.temperature_2m_max,
              min_temp: data.daily.temperature_2m_min,
              avg_temp: data.daily.temperature_2m_mean,
            }))
          );
        })
      );
  }

  private getCoordinates(city: string): Observable<City>
  {
    //console.log("This is the weather for: ", city);
    //console.log("getCoordinates()");

    const url = `${this.locationURL}?name=${encodeURIComponent(city)}&count=1`;
    //console.log("url: ", url);

    return this.httpClient.get<any>(url).pipe(
      map((data) => {
          let city_data = data.results?.[0];
          if(!city_data)
          {
            throw new Error(`City not found "${city} `);
          }

          return {
            city: city_data.name,
            latitude: String(city_data.latitude),
            longitude: String(city_data.longitude),
            country: city_data.country,
          };
      })
    );
  }
}
