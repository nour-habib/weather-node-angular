import { Component, signal } from '@angular/core';
import { Weather } from './services//backend/weather';
import { WeatherApiService } from './services/weather-api/weather-api-service';
import { SearchForm } from './models/search_form';
import { History } from './models/history';
import { forkJoin } from 'rxjs';
import {
  form,
  FormField,
  required,
  submit,
  minLength,
  schema,
  validate
} from '@angular/forms/signals';
import { YoutubeApiService } from './services/youtube-api/youtube-api-service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormField, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  cityArray = ["Vancouver", "Tokyo", "Miami"];
  weatherCityArray = signal<Weather[]>([]);

  historyArray = signal<History[]>([]);
  historyData = signal<History[]>([]);

  searchItem = signal<History| null>(null);

  youtubeVideos = signal<{ id: string; title: string; thumbnail: string}[]>([]);

  menuToggle = signal<boolean>(false);

  editingNote = signal<number | null>(null);
  noteDraft = "";


  constructor(private backendService: Weather, private weatherAPIService: WeatherApiService, private youtubeAPIService: YoutubeApiService){}

  ngOnInit(){
    this.getCityWeather();
    this.getData();
  }

  readonly searchModel = signal<SearchForm>({
    city: '',
    fromDate: '',
    toDate: '',
  });

  readonly searchSchema = schema<SearchForm> ((x) => {
    required(x.city, { message: 'City is required.'});
    minLength(x.city, 1);
    if(x.toDate && x.fromDate)
    {
      validate(x.toDate, ({ value, valueOf }) => {
        var to = value();
        var from = valueOf(x.fromDate!);
  
        if (to < from)
        {
          return { kind: 'invalidateDateRange', message: 'End date must be greater than the start date' }
        }
        else
        {
          return null;
        }
  
      });
    }
  });

  readonly searchForm = form(this.searchModel, this.searchSchema);

  async searchClick(event: Event)
  {
    // console.log("search button clicked");

    // console.log('model:', this.searchModel());
    // console.log('valid:', this.searchForm().valid());
    // console.log('errors:', this.searchForm().errorSummary());

    event.preventDefault();
    
    await submit(this.searchForm, async (fieldTree) => {
      const inputData = fieldTree().value();
      // console.log("inputData: ", inputData);
      // enter api call here
      await this.processSearchForm(inputData.city, inputData.fromDate, inputData.toDate);
    });
  }

  async processSearchForm(city: string, fromDate: string, toDate: string)
  {
    this.weatherAPIService.getHistory(city, fromDate, toDate).subscribe((data) => {
        // console.log("city: ", city);
        // console.log("max temp: ", data.max_temp);
        // console.log("min temp: ", data.min_temp);
        // console.log("date: ", data.dates);
        this.searchItem.set(data);
    });

    this.getYoutubeVideos(city);

  }

  getCityWeather()
  {
    forkJoin(
      this.cityArray.map((city) => this.weatherAPIService.getHistory(city))).subscribe({
        next: (data) => this.historyArray.set(data),
        error: (error) => console.error(error.message),
      });
  }

  saveCityWeather(history: History)
  {
    this.backendService.saveWeatherData(history).subscribe({
      next: () => 
      { //console.log(`Saved ${history}`);
        alert(`${history.city} is successfully saved`);
        this.getData();
      },
      error: (error) => console.log(error),
    });
  }

  getData()
  {
    //console.log("getData() called")
    this.backendService.getSavedData().subscribe({
      next: (data) => {
        // console.log("data received: ", data);
        // console.log('first saved row:', data[0]);
        this.historyData.set(data)
      },
      error: (error) => console.log(error),
    });
  }

  delete(history: History)
  {
    if(!history.id)
    {
      return ;
    }
    this.backendService.delete(history.id).subscribe({
      next: () => 
        {
          alert(`${history.city} is successfully deleted.`);
          this.getData();
        },
      error: (error) => console.log("Delete error: ", error)
    });
  }

  edit(id: number)
  {
    this.backendService.edit(id, this.noteDraft).subscribe({
      next: () => 
      {
        this.editingNote.set(null);
        this.getData();
      },
      error: (error) => console.log("Update error: ", error.message),
    });
  }

  beginEditing(history: History)
  {
    this.editingNote.set(history.id!);
    if(history.note)
    {
      this.noteDraft = history.note;
    }
    else
    {
      this.noteDraft = "";
    }
    
  }

  exportData(format: string)
  {
    this.backendService.exportData(format).subscribe({
      next: (blob) => {
        let extension;
        if (format === 'excel')
        {
          extension = 'xlsx';
        }
        else
        {
          extension = format;
        }

        const docElement = document.createElement('a');
        docElement.href = URL.createObjectURL(blob);
        docElement.download = 'exportedData.' + extension;
        docElement.click();
        URL.revokeObjectURL(docElement.href);

        //console.log("Data exported in format: ", format);

      },
      error: (error) => console.log("Error with exporting data: ", error)
    });

  }

  getYoutubeVideos(city: string)
  {
    this.youtubeAPIService.findVideos(city).subscribe({
      next: (videos) => this.youtubeVideos.set(videos),
      error: (error) => console.log("Youtube error: ", error)
    });
  }

  showMenu()
  {
    if(this.menuToggle() === true)
    {
      this.menuToggle.set(false);
    }
    else
    {
      this.menuToggle.set(true);
    }

  }

  showDate(history: History)
  {
    if( Array.isArray(history.dates))
    {
      return history.dates[0];
    }

    return history.dates;

  }
}
