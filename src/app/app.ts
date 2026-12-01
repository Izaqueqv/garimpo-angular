/*
 * =====================================================================
 * app.ts — COMPONENTE PRINCIPAL (a "moldura" do site)
 * =====================================================================
 * Este componente aparece em TODAS as páginas. Ele desenha:
 *   - a faixa de aviso no topo,
 *   - o cabeçalho com o logo e o MENU DE NAVEGAÇÃO,
 *   - o <router-outlet>, que é o "espaço" onde cada página é exibida,
 *   - o rodapé.
 *
 * O que é um COMPONENTE no Angular?
 *   É um pedaço da tela com 3 partes: o HTML (template), o estilo (CSS)
 *   e a lógica (a classe TypeScript). O decorador @Component junta tudo.
 *
 * [Requisito do trabalho: menu de navegação com routerLink]
 * =====================================================================
 */
import { Component, inject } from '@angular/core';
import { CarrinhoService } from './services/carrinho.service';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  // selector: nome da tag HTML deste componente. Está usada no index.html como <app-root>.
  selector: 'app-root',
  // standalone: true = componente independente, não precisa ser declarado dentro de um NgModule.
  standalone: true,
  // imports: as ferramentas do Angular que o HTML abaixo usa.
  //   RouterLink       → permite usar routerLink nos links do menu
  //   RouterLinkActive → destaca o link da página atual
  //   RouterOutlet     → permite usar a tag <router-outlet>
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="aviso">Garimpo: peças únicas para dar uma nova história ao seu estilo.</div>
    <header class="cabecalho">
      <a class="logo" routerLink="/">garimpo<span>.</span></a>

      <!--
        MENU DE NAVEGAÇÃO
        - routerLink="/produtos": navega para a rota SEM recarregar a página
          (diferente de href, que recarregaria o site inteiro).
        - routerLinkActive="ativo": DIRETIVA que adiciona a classe CSS "ativo" ao link
          da página em que o usuário está (ele fica com outra cor).
        - [routerLinkActiveOptions]="{exact:true}": no "Início" (rota "/") só marca como
          ativo se a URL for exatamente "/". Sem isso, ele ficaria ativo em todas as páginas,
          porque toda URL começa com "/".
      -->
      <nav>
        <a routerLink="/" routerLinkActive="ativo" [routerLinkActiveOptions]="{exact:true}">Início</a>
        <a routerLink="/produtos" routerLinkActive="ativo">Produtos</a>
        <a routerLink="/lista" routerLinkActive="ativo">Lista de peças</a>
        <!-- {{ }} é INTERPOLAÇÃO (data-binding): mostra na tela o valor que vem do TypeScript.
             Aqui mostra quantas peças existem no carrinho, e o número atualiza sozinho. -->
        <a routerLink="/carrinho" routerLinkActive="ativo">Carrinho ({{ carrinho.quantidade() }})</a>
        <a routerLink="/gerenciar" routerLinkActive="ativo">Gerenciar peças</a>
      </nav>
    </header>

    <!-- router-outlet: lugar onde o Angular coloca a página da rota atual
         (Home, Catalogo, Carrinho...). O menu e o rodapé continuam fixos. -->
    <main><router-outlet /></main>
    <footer>© 2026 Garimpo - Brechó online</footer>
  `
})
export class App {
  // inject(CarrinhoService): pede ao Angular o service do carrinho (INJEÇÃO DE DEPENDÊNCIA).
  // Usamos aqui só para mostrar a quantidade de itens no link "Carrinho (X)" do menu.
  carrinho = inject(CarrinhoService);
}
