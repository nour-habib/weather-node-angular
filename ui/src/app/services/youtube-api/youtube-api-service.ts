import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class YoutubeApiService {

  httpClient = inject(HttpClient);

  youtubeURL = 'https://www.googleapis.com/youtube/v3/search';
  
findVideos(city: string): Observable<{id: string; title: string; thumbnail: string}[]>
{

  console.log("youtube API key: ", environment.youtubeAPIKey);

  const params = new URLSearchParams({
    part: 'snippet',
    type: 'video',

    maxResults: '5',
    q: `${city} travel`,
    key: environment.youtubeAPIKey,
  });

  return this.httpClient.get<any>(`${this.youtubeURL}?${params}`).pipe(
    map( (result) => result.items.map((item: any) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails.medium.url,
})))
  );

}
}
