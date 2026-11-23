import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProdutoService, Produto } from '../services/produto.service';
import { CarrinhoService } from '../services/carrinho.service';

@Component({
  standalone: true,
  imports: [CurrencyPipe, FormsModule],
  template: `
    <section class="conteudo">
      <span class="etiqueta">NOSSO CATÁLOGO</span>
      <h1>Encontre sua próxima peça</h1>
      <input class="campo" type="text" name="pesquisa" placeholder="Pesquisar por nome, categoria ou tamanho..." [(ngModel)]="pesquisa">
      <p>{{ produtos.pesquisar(pesquisa).length }} peça(s) encontrada(s)</p>
      <div class="grade">
        @for (produto of produtos.pesquisar(pesquisa); track produto.id) {
          <article class="card clicavel" (click)="abrir(produto.id)">
            <img [src]="'img/' + produto.imagem + '.jpg'" [alt]="produto.nome">
            <div class="card-info">
              <h3>{{ produto.nome }}</h3>
              <p>{{ produto.categoria }} · Tamanho {{ produto.tamanho }}</p>
              <strong>{{ produto.preco | currency:'BRL' }}</strong>
              <p>{{ produto.descricao }}</p>
              <button class="botao" (click)="adicionar(produto, $event)">Adicionar ao carrinho</button>
            </div>
          </article>
        } @empty {
          <p>Nenhum produto encontrado.</p>
        }
      </div>
    </section>
  `
})
export class Catalogo {
  produtos = inject(ProdutoService);
  carrinho = inject(CarrinhoService);
  adicionar(produto: Produto, evento: Event): void { evento.stopPropagation(); this.carrinho.adicionar(produto); }
  private router = inject(Router);
  pesquisa = '';

  abrir(id: number): void {
    this.router.navigate(['/produtos', id]);
  }
}