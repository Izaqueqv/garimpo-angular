/*
 * =====================================================================
 * catalogo.ts — CATÁLOGO DE PRODUTOS COM PESQUISA (rota "/produtos")
 * =====================================================================
 * Mostra os produtos em uma grade de cartões e tem um campo de busca.
 * A lista é filtrada AO VIVO enquanto o usuário digita.
 *
 * Conceitos para mostrar ao professor nesta página:
 *   - Two-way binding [(ngModel)] no campo de pesquisa
 *   - @for / @empty para repetir os cartões
 *   - Property binding [src] e [alt] nas imagens
 *   - Event binding (click) no cartão e no botão
 *   - Navegação por código com router.navigate()
 *   - Pipe "currency" para formatar o preço em reais
 * =====================================================================
 */
import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProdutoService, Produto } from '../services/produto.service';
import { CarrinhoService } from '../services/carrinho.service';

@Component({
  standalone: true,
  // CurrencyPipe → permite usar "| currency" para formatar dinheiro
  // FormsModule  → permite usar [(ngModel)] no campo de pesquisa
  imports: [CurrencyPipe, FormsModule],
  template: `
    <section class="conteudo">
      <span class="etiqueta">NOSSO CATÁLOGO</span>
      <h1>Encontre sua próxima peça</h1>

      <!--
        TWO-WAY BINDING (ligação nos dois sentidos) com [(ngModel)]="pesquisa":
          - o que o usuário digita vai para a variável "pesquisa" do TypeScript;
          - se a variável mudar no código, o texto do campo também muda.
        Como a lista abaixo usa "pesquisa", ela é refeita a cada letra digitada.
      -->
      <input class="campo" type="text" name="pesquisa" placeholder="Pesquisar por nome, categoria ou tamanho..." [(ngModel)]="pesquisa">

      <!-- INTERPOLAÇÃO: mostra quantos produtos a pesquisa encontrou -->
      <p>{{ produtos.pesquisar(pesquisa).length }} peça(s) encontrada(s)</p>

      <div class="grade">
        <!--
          @for: BLOCO DE CONTROLE que repete o HTML para cada produto do array
          (parecido com um "for" da programação, mas dentro do HTML).
          "track produto.id" informa ao Angular qual campo identifica cada item, assim ele
          só redesenha os cartões que mudaram, em vez de refazer a lista inteira.
        -->
        @for (produto of produtos.pesquisar(pesquisa); track produto.id) {
          <!-- EVENT BINDING (click): ao clicar no cartão, chama abrir() e vai para o detalhe -->
          <article class="card clicavel" (click)="abrir(produto.id)">
            <!--
              PROPERTY BINDING [src]: o valor do atributo é calculado no TypeScript.
              Ex.: imagem "jaqueta-jeans" → src="img/jaqueta-jeans.jpg"
            -->
            <img [src]="'img/' + produto.imagem + '.jpg'" [alt]="produto.nome">
            <div class="card-info">
              <h3>{{ produto.nome }}</h3>
              <p>{{ produto.categoria }} · Tamanho {{ produto.tamanho }}</p>
              <!-- PIPE: "| currency:'BRL'" transforma 149 em "R$ 149,00" -->
              <strong>{{ produto.preco | currency:'BRL' }}</strong>
              <p>{{ produto.descricao }}</p>
              <!-- $event é o objeto do clique. É passado para impedir que o clique
                   no botão também abra a página de detalhe (ver método adicionar abaixo). -->
              <button class="botao" (click)="adicionar(produto, $event)">Adicionar ao carrinho</button>
            </div>
          </article>
        } @empty {
          <!-- @empty: aparece apenas quando a pesquisa não encontra nenhum produto -->
          <p>Nenhum produto encontrado.</p>
        }
      </div>
    </section>
  `
})
export class Catalogo {
  // INJEÇÃO DE DEPENDÊNCIA: pedimos ao Angular os services que esta página precisa.
  // Não usamos "new ProdutoService()" porque assim todas as páginas recebem a MESMA instância
  // (os mesmos produtos e o mesmo carrinho).
  produtos = inject(ProdutoService);
  carrinho = inject(CarrinhoService);

  // Adiciona o produto ao carrinho.
  // evento.stopPropagation() impede o clique de "subir" para o cartão (<article>).
  // Sem isso, clicar em "Adicionar ao carrinho" também dispararia o (click) do cartão,
  // e o usuário seria levado para a página de detalhe sem querer.
  adicionar(produto: Produto, evento: Event): void {
    evento.stopPropagation();
    this.carrinho.adicionar(produto);
  }

  // Router: service do Angular usado para navegar entre páginas pelo código TypeScript.
  private router = inject(Router);

  // Texto digitado no campo de pesquisa (ligado ao input pelo [(ngModel)]).
  // Começa vazio, então no início todos os produtos aparecem.
  pesquisa = '';

  // FUNÇÃO DE NAVEGAÇÃO: leva para /produtos/ID (página de detalhe).
  // Ex.: abrir(5) → navega para /produtos/5
  // [Requisito do trabalho: funções de navegação com router.navigate()]
  abrir(id: number): void {
    this.router.navigate(['/produtos', id]);
  }
}
