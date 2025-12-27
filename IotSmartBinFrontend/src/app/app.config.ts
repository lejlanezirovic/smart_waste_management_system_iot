import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

///import { NgModule } from '@angular/core'; //sta je ng module
//import { BrowserModule } from '@angular/platform-browser';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideDatabase, getDatabase } from '@angular/fire/database';
//import { RouterOutlet } from '@angular/router';

import {firebaseConfig} from '../environments/environment';//ivjde importujem konstantu iz ts faja
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideFirebaseApp(()=> initializeApp(firebaseConfig)),
    provideDatabase(()=> getDatabase())
  ]
};
