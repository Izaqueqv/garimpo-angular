import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarrinhoService } from '../services/carrinho.service';
@Component({
    standalone: true, imports: [CurrencyPipe, RouterLink],
    template: `
    <section class="conteudo"><span class="etiqueta">SUAS ESCOLHAS</span><h1>Meu carrinho</h1>
    
    @if (carrinho.itens.length === 0) {
    <div class="resumo-lista"><p>Seu carrinho está vazio.</p><a class="botao" routerLink="/lista">Ver peças</a></div>
        } @else {
            <div class="lista-cards">
    @for (item of carrinho.itens; track item.produto.id) {
    <article class="lista-card">
    <img [src]="'img/' + item.produto.imagem + '.jpg'" [alt]="item.produto.nome">
    <div><h2>{{ item.produto.nome }}</h2><p>{{ item.produto.preco | currency:'BRL' }} cada</p>
    <strong>Subtotal: {{ item.produto.preco * item.quantidade | currency:'BRL' }}</strong>
    <div class="acoes-lista">
    <button class="botao secundario" (click)="carrinho.diminuir(item.produto.id)">−</button>
    <strong>{{ item.quantidade }}</strong>
    <button class="botao secundario" (click)="carrinho.adicionar(item.produto)">+</button>
    <button class="link excluir" (click)="carrinho.remover(item.produto.id)">Remover</button>
    </div></div></article>
    }</div>
    <div class="resumo-lista"><h2>Total: {{ carrinho.total() | currency:'BRL' }}</h2>
        <p>Simulação acadêmica, sem pagamento real.</p>
    <button class="botao secundario" (click)="carrinho.limpar()">Esvaziar carrinho</button>
        <a class="botao" routerLink="/lista">Continuar escolhendo</a></div>
    }</section>`
})
export class Carrinho { carrinho = inject(CarrinhoService); }
