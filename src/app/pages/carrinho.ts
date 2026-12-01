/*
 * =====================================================================
 * carrinho.ts — PÁGINA DO CARRINHO (rota "/carrinho")
 * =====================================================================
 * Mostra os itens que o usuário adicionou, com botões para aumentar (+),
 * diminuir (−) e remover cada item, o subtotal de cada peça e o total.
 *
 * Esta página quase não tem lógica própria: toda a regra (somar total,
 * aumentar, diminuir, remover) fica no CarrinhoService. A página só
 * mostra os dados e chama os métodos do service quando um botão é clicado.
 * =====================================================================
 */
import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarrinhoService } from '../services/carrinho.service';

@Component({
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    <section class="conteudo">
      <span class="etiqueta">SUAS ESCOLHAS</span><h1>Meu carrinho</h1>

      <!--
        @if / @else: se o carrinho estiver vazio (nenhum item no array),
        mostra uma mensagem e um link para a lista. Senão, mostra os itens.
      -->
      @if (carrinho.itens.length === 0) {
        <div class="resumo-lista">
          <p>Seu carrinho está vazio.</p>
          <a class="botao" routerLink="/lista">Ver peças</a>
        </div>
      } @else {
        <div class="lista-cards">
          <!-- Um cartão para cada item do carrinho -->
          @for (item of carrinho.itens; track item.produto.id) {
            <article class="lista-card">
              <img [src]="'img/' + item.produto.imagem + '.jpg'" [alt]="item.produto.nome">
              <div>
                <h2>{{ item.produto.nome }}</h2>
                <p>{{ item.produto.preco | currency:'BRL' }} cada</p>
                <!-- Subtotal calculado direto no HTML: preço × quantidade, formatado em reais -->
                <strong>Subtotal: {{ item.produto.preco * item.quantidade | currency:'BRL' }}</strong>
                <div class="acoes-lista">
                  <!-- Botões de quantidade: cada (click) chama um método do CarrinhoService -->
                  <button class="botao secundario" (click)="carrinho.diminuir(item.produto.id)">−</button>
                  <strong>{{ item.quantidade }}</strong>
                  <button class="botao secundario" (click)="carrinho.adicionar(item.produto)">+</button>
                  <button class="link excluir" (click)="carrinho.remover(item.produto.id)">Remover</button>
                </div>
              </div>
            </article>
          }
        </div>

        <!-- Resumo com o valor total. total() soma preço × quantidade de todos os itens. -->
        <div class="resumo-lista">
          <h2>Total: {{ carrinho.total() | currency:'BRL' }}</h2>
          <p>Simulação acadêmica, sem pagamento real.</p>
          <button class="botao secundario" (click)="carrinho.limpar()">Esvaziar carrinho</button>
          <a class="botao" routerLink="/lista">Continuar escolhendo</a>
        </div>
      }
    </section>`
})
export class Carrinho {
  // Injeta o MESMO carrinho usado nas outras páginas e no menu.
  // Por isso, os itens adicionados no Catálogo ou na Lista aparecem aqui.
  // Quando um botão muda o carrinho, o Angular atualiza a tela sozinho
  // (inclusive o contador "Carrinho (X)" no menu).
  carrinho = inject(CarrinhoService);
}
