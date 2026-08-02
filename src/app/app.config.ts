import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {HTTP_INTERCEPTORS, provideHttpClient,withInterceptorsFromDi} from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { JwtInterceptor } from './Services/jwt.interceptor';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
     provideHttpClient(), provideAnimations(),
     provideHttpClient(withInterceptorsFromDi()),
     {
      provide:HTTP_INTERCEPTORS,
      useClass:JwtInterceptor,
      multi:true

     }
  ]
};
