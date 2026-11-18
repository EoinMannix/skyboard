import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export class Flight {
    _id!: string;
    flight!: string;
    direction!: string;
    place!: string;
    time!: string;
    gate?: string;
    terminal?: string;
    status!: string;
    colour!: string;
    starred!: boolean;

}

export class Airport {
    _id!: string;
    airportName!: string;
    airportCode!: string;
    summary!: string;
    flights!: Flight[];
}

@Service()
export class SkyboardData {
    private http = inject(HttpClient);
    private apiBaseUrl = 'http://localhost:3000/api';

    public async getFlights(airportid: string): Promise<Flight[]> {
        const url = `${this.apiBaseUrl}/airports/${airportid}`;
        const airport = await firstValueFrom(this.http.get<Airport>(url));
        return airport.flights;
    }
}
