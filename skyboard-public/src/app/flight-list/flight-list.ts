import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { StatusPipe } from '../status-pipe'; 
import { SkyboardData } from '../skyboard-data';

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

@Component ({
  imports: [StatusPipe],
  selector: 'app-flight-list',
  styleUrl: './flight-list.css',
  templateUrl: './flight-list.html',
})

export class FlightList {
  private skyboardData = inject(SkyboardData);
  private cdr = inject(ChangeDetectorRef);

  flights: Flight[] = [];

  private async getFlights(): Promise<void> {
    const airportid = '6adcbff64fba4e8c9677faf9';

    try {
      this.flights = await this.skyboardData.getFlights(airportid);
      console.log('Fetched flights:', this.flights);
      this.cdr.detectChanges();
    }
    catch (error) {
      console.error('Error fetching flights:', error);
    }
  }

  ngOnInit(): void {
    this.getFlights();
  }
}