/*
 * =====================================================================
 * main.ts — PONTO DE PARTIDA DA APLICAÇÃO
 * =====================================================================
 * É o primeiro arquivo TypeScript que o Angular executa quando o site
 * abre no navegador. A função dele é "ligar" a aplicação:
 *   1. Diz qual é o componente principal (App, em app/app.ts).
 *   2. Registra as rotas (AppRoutingModule).
 *   3. Configura o idioma/região para português do Brasil.
 *
 * Caminho completo: index.html tem a tag <app-root> → main.ts inicia o
 * componente App → App desenha o menu e o <router-outlet>, onde as
 * páginas aparecem.
 * =====================================================================
 */
import { LOCALE_ID, importProvidersFrom } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { AppRoutingModule } from './app/app-routing.module';

// Formata moeda e números no padrão brasileiro (R$ 149,00).
// Sem isso, o pipe "currency" mostraria o preço no formato americano (R$149.00).
registerLocaleData(localePt);

// bootstrapApplication = "inicializar a aplicação" usando o componente App como raiz.
// "providers" é a lista de coisas que ficam disponíveis para toda a aplicação:
//   - importProvidersFrom(AppRoutingModule): ativa o sistema de rotas (navegação entre páginas).
//   - LOCALE_ID = 'pt-BR': define o português do Brasil como idioma padrão.
bootstrapApplication(App, {
  providers: [importProvidersFrom(AppRoutingModule), { provide: LOCALE_ID, useValue: 'pt-BR' }]
}).catch(erro => console.error(erro)); // se algo der errado ao iniciar, mostra o erro no console do navegador
