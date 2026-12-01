/*
 * =====================================================================
 * lista.ts — LISTA DE PEÇAS (rota "/lista")
 * =====================================================================
 * Mostra todos os produtos em cartões horizontais (um embaixo do outro),
 * no mesmo estilo de uma lista de tarefas. Cada cartão tem um botão para
 * ver os detalhes e outro para adicionar ao carrinho.
 *
 * Diferença em relação ao Catálogo: aqui não há pesquisa, e a navegação
 * para o detalhe é feita com [routerLink] no HTML (no Catálogo é feita
 * por código, com router.navigate()). São duas formas de navegar no Angular.
 * =====================================================================
 */
import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProdutoService } from '../services/produto.service';
import { CarrinhoService } from '../services/carrinho.service';

@Component({
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    <section class="conteudo">
      <span class="etiqueta">GARIMPO EM LISTA</span><h1>Lista de peças</h1>
      <p>Produtos organizados em cartões, como na lista de tarefas.</p>

      <!-- .length = quantidade de itens do array → mostra o total de produtos -->
      <div class="resumo-lista">{{ produtos.listar().length }} produtos cadastrados</div>

      <div class="lista-cards">
        <!-- @for: cria um cartão para cada produto "p" da lista -->
        @for (p of produtos.listar(); track p.id) {
          <article class="lista-card">
            <img [src]="'img/' + p.imagem + '.jpg'" [alt]="p.nome">
            <div>
              <span class="etiqueta">{{ p.categoria }} · {{ p.tamanho }}</span>
              <h2>{{ p.nome }}</h2>
              <p>{{ p.descricao }}</p>
              <strong>{{ p.preco | currency:'BRL' }}</strong>
              <div class="acoes-lista">
                <!--
                  [routerLink] com colchetes = PROPERTY BINDING: o link é montado com dados do produto.
                  ['/produtos', p.id] vira a URL /produtos/5 (se p.id for 5).
                -->
                <a class="botao secundario" [routerLink]="['/produtos', p.id]">Detalhes</a>
                <!-- EVENT BINDING: chama direto o método adicionar() do CarrinhoService -->
                <button class="botao" (click)="carrinho.adicionar(p)">Adicionar ao carrinho</button>
              </div>
            </div>
          </article>
        }
      </div>
    </section>`
})
export class ListaProdutos {
  // Os dois services ficam públicos (sem "private") porque o HTML acima usa os dois diretamente.
  produtos = inject(ProdutoService);
  carrinho = inject(CarrinhoService);
}
