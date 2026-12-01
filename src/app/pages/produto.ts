/*
 * =====================================================================
 * produto.ts — DETALHE DE UM PRODUTO (rota "/produtos/:id")
 * =====================================================================
 * Mostra as informações de UM produto. Qual produto? O que estiver na URL:
 * /produtos/3 mostra o produto de id 3.
 *
 * Fluxo:
 *   1. Lê o ":id" da URL usando ActivatedRoute.
 *   2. Pede ao ProdutoService o produto com esse id (método buscar).
 *   3. Se encontrou, mostra os dados; se não, mostra "Produto não encontrado".
 * =====================================================================
 */
import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutoService } from '../services/produto.service';
import { CarrinhoService } from '../services/carrinho.service';


@Component({
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <section class="conteudo">
      <!--
        @if: BLOCO DE CONDIÇÃO. Só mostra o conteúdo se "produto" existir.
        "as p" cria um apelido curto: dentro do bloco, usamos "p" no lugar de "produto".
        Se alguém acessar /produtos/999 (id que não existe), cai no @else.
      -->
      @if (produto; as p) {
        <div class="detalhe">
          <img [src]="'img/' + p.imagem + '.jpg'" [alt]="p.nome">

          <div>
            <!-- Dentro do {{ }} dá para chamar métodos de JavaScript, como toUpperCase() (deixa em maiúsculas) -->
            <span class="etiqueta">
              {{ p.categoria.toUpperCase() }} · PEÇA ÚNICA
            </span>

            <h1>{{ p.nome }}</h1>
            <strong class="preco">
              {{ p.preco | currency:'BRL' }}
            </strong>

            <p>Tamanho: {{ p.tamanho }}</p>
            <p>{{ p.descricao }}</p>

            <!-- EVENT BINDING: cada botão chama uma função quando é clicado -->
            <button class="botao" (click)="carrinho.adicionar(p)">
              Adicionar ao carrinho
            </button>

            <button class="botao secundario" (click)="voltar()">
              Voltar ao catálogo
            </button>

            <button class="botao secundario" (click)="editar(p.id)">
              Editar produto
            </button>
          </div>
        </div>
      } @else {
        <!-- Aparece quando o id da URL não corresponde a nenhum produto -->
        <h1>Produto não encontrado</h1>

        <button class="botao secundario" (click)="voltar()">
          Voltar ao catálogo
        </button>
      }
    </section>
  `
})

export class ProdutoDetalhe {
  private router = inject(Router);
  carrinho = inject(CarrinhoService);

  // Esta linha faz tudo de uma vez. Lendo de dentro para fora:
  //   inject(ActivatedRoute)       → pega as informações da rota atual (a URL aberta agora)
  //   .snapshot.paramMap.get('id') → lê o valor do ":id" da URL. Vem como TEXTO, ex.: "3"
  //   Number(...)                  → converte o texto "3" para o número 3
  //   inject(ProdutoService).buscar(3) → procura o produto de id 3 no service
  // O resultado (o produto, ou undefined se não existir) fica na variável "produto",
  // que é usada no @if do HTML.
  produto = inject(ProdutoService).buscar(Number(inject(ActivatedRoute).snapshot.paramMap.get('id')));

  // FUNÇÃO DE NAVEGAÇÃO: volta para a página do catálogo.
  voltar(): void {
    this.router.navigate(['/produtos']);
  }

  // FUNÇÃO DE NAVEGAÇÃO com QUERY PARAMS (parâmetros depois do "?" na URL).
  // Leva para /gerenciar?editar=3. A página Gerenciar lê esse "editar=3"
  // e já abre o formulário preenchido com o produto 3 (ver ngOnInit em gerenciar.ts).
  editar(id: number): void {
    this.router.navigate(['/gerenciar'], { queryParams: { editar: id } });
  }
}
