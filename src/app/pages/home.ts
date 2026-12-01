/*
 * =====================================================================
 * home.ts — PÁGINA INICIAL (rota "/")
 * =====================================================================
 * Página de apresentação do brechó. É a mais simples: só tem HTML fixo
 * e um botão que leva ao catálogo. Não tem lógica na classe.
 * =====================================================================
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  // RouterLink é importado porque o botão "Ver produtos" usa routerLink.
  // Note que este componente não tem "selector": ele não é usado como tag em outro HTML,
  // é mostrado pelo <router-outlet> quando a rota "/" é acessada (ver app-routing.module.ts).
  imports: [RouterLink],
  template: `
    <!-- Bloco de destaque (hero): título, texto e imagem principal -->
    <section class="hero">
      <div>
        <span class="etiqueta">MODA CIRCULAR</span>
        <h1>Uma nova história para cada peça.</h1>
        <p>Encontre roupas e acessórios especiais no nosso brechó. Peças selecionadas, preços acessíveis e consumo consciente.</p>
        <!-- routerLink leva para a página /produtos sem recarregar o site -->
        <a class="botao" routerLink="/produtos">Ver produtos</a>
      </div>
      <!-- O caminho "img/..." aponta para a pasta public/img do projeto -->
      <img src="img/jaqueta-jeans.jpg" alt="Jaqueta jeans disponível no Garimpo">
    </section>

    <!-- Três cartões com os benefícios de comprar em brechó -->
    <section class="conteudo">
      <h2>Por que garimpar?</h2>
      <div class="beneficios">
        <article><h3>Peças únicas</h3><p>Produtos selecionados com cuidado.</p></article>
        <article><h3>Preço acessível</h3><p>Moda com qualidade e economia.</p></article>
        <article><h3>Consumo consciente</h3><p>Mais uma chance para roupas que merecem ser usadas.</p></article>
      </div>
    </section>
  `
})
// Classe vazia: a página inicial só exibe conteúdo, não precisa de variáveis nem funções.
export class Home {}
