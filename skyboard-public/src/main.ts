import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { FlightList } from './app/flight-list/flight-list';

bootstrapApplication(FlightList, appConfig)
  .catch((err) => console.error(err));
