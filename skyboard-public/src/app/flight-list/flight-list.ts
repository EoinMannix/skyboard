import { Component, signal } from '@angular/core';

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
  imports: [],
  selector: 'app-flight-list',
  styleUrl: './flight-list.css',
  templateUrl: './flight-list.html',
})
export class FlightList {
  flight: Flight = {
    _id: '6adcbff64fba4e8c9677fb01',
    flight: 'EI152',
    direction: 'departure',
    place: 'London (LHR)',
    time: '06:45',
    gate: '102',
    status: 'On time',
    colour: 'success',
    starred: true
  };
}

