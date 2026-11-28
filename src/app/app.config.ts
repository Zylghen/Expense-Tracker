import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Normal URLs like /summary. The server must send index.html for every page
    // (Live Server does this with the "liveServer.settings.file" setting in .vscode/settings.json).
    provideRouter(routes),
  ],
};
