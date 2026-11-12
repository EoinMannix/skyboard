import { Component, signal } from '@angular/core';
import { StatusPipe } from '../status-pipe';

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

@Component({
  imports: [StatusPipe],
  selector: 'app-flight-list',
  styleUrl: './flight-list.css',
  templateUrl: './flight-list.html',
})

export class FlightList {
  flights: Flight[] = [
    {
      _id: '6adcbff64fba4e8c9677fb01',
      flight: 'EI152',
      direction: 'departure',
      place: 'London (LHR)',
      time: '06:45',
      gate: '102',
      status: 'On time',
      colour: 'success',
      starred: true 
    },
    {
      _id: '6adcbff64fba4e8c9677fb02',
      flight: 'FR7132',
      direction: 'departure',
      place: 'Barcelona (BCN)',
      time: '07:15',
      gate: '210',
      status: 'Delayed',
      colour: 'danger',
      starred: false
    }
  ];
}

