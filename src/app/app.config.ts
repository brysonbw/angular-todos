import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { environment } from '@environments/environment.development';
import { APP_LOCAL_STORAGE } from './app.tokens';

const APP_LOCAL_STORAGE_KEY = environment?.appName
  ? environment.appName.trim().toLowerCase().replaceAll(' ', '-')
  : 'app';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: APP_LOCAL_STORAGE, useValue: APP_LOCAL_STORAGE_KEY },
  ],
};
