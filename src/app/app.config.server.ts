import { mergeApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/ssr';
import { appConfig } from './app.config';

// Usado só no build, para gerar o HTML pronto da página (pré-renderização).
export const config = mergeApplicationConfig(appConfig, { providers: [provideServerRendering()] });
