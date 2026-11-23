import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProdutoService } from '../services/produto.service';
import { CarrinhoService } from '../services/carrinho.service';
@Component({
    standalone: true, imports: [CurrencyPipe, RouterLink],
    template: `
    <section class="conteudo">
    <span class="etiqueta">GARIMPO EM LISTA</span><h1>Lista de peças</h1>
        <p>Produtos organizados em cartões, como na lista de tarefas.</p>
    <div class="resumo-lista">{{ produtos.listar().length }} produtos cadastrados</div>
    <div class="lista-cards">

    @for (p of produtos.listar(); track p.id) {
        <article class="lista-card">
        <img [src]="'img/' + p.imagem + '.jpg'" [alt]="p.nome">
        <div><span class="etiqueta">{{ p.categoria }} · {{ p.tamanho }}</span>
        <h2>{{ p.nome }}</h2><p>{{ p.descricao }}</p>
        <strong>{{ p.preco | currency:'BRL' }}</strong>
        <div class="acoes-lista"><a class="botao secundario" [routerLink]="['/produtos', p.id]">Detalhes</a>
        <button class="botao" (click)="carrinho.adicionar(p)">Adicionar ao carrinho</button></div>
        </div></article>
        }
        </div></section>`
    })
    export class ListaProdutos {
        produtos = inject(ProdutoService);
        carrinho = inject(CarrinhoService);

}
