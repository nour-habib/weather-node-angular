export interface History
{
    id?: number;
    note?: string;
    city: string;
    country: string;
    latitude: string;
    longitude: string;
    dates: Array<string>;
    max_temp: Array<number>;
    min_temp: Array<number>;
    avg_temp: Array<number>;
}