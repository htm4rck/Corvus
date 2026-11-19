import { ASSISTANT_PROVIDER } from './core/guides/assistant.providers';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { SCREEN_GUIDES_PROVIDER } from './core/guides/screen-guides.config';
export const appConfig: ApplicationConfig={providers:[ASSISTANT_PROVIDER,SCREEN_GUIDES_PROVIDER,provideBrowserGlobalErrorListeners(),provideHttpClient(),provideRouter(routes)]};
