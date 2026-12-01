/*
 * =====================================================================
 * carrinho.service.ts — SERVICE DO CARRINHO DE COMPRAS
 * =====================================================================
 * Guarda os itens que o usuário colocou no carrinho e as regras para
 * adicionar, diminuir, remover e calcular o total.
 *
 * Por ser um service compartilhado (providedIn: 'root'), o MESMO carrinho
 * é usado pelo menu (contador), pelo Catálogo, pela Lista, pelo Detalhe e
 * pela página do Carrinho. Clicar em "Adicionar" em qualquer página altera
 * o mesmo carrinho.
 *
 * Assim como os produtos, o carrinho fica só na memória: recarregar a
 * página (F5) esvazia o carrinho. Não existe pagamento real.
 * =====================================================================
 */
import { Injectable } from '@angular/core';
import { Produto } from './produto.service';

@Injectable({ providedIn: 'root' })
export class CarrinhoService {
  // Lista de itens do carrinho. Cada item guarda o produto e QUANTAS unidades foram adicionadas.
  // Exemplo: [{ produto: {id: 1, nome: 'Jaqueta jeans', ...}, quantidade: 2 }]
  itens: { produto: Produto; quantidade: number }[] = [];

  // ADICIONAR: se o produto já está no carrinho, aumenta a quantidade em 1;
  // se ainda não está, coloca no carrinho com quantidade 1.
  // Usado nos botões "Adicionar ao carrinho" e no botão "+" da página do carrinho.
  adicionar(p: Produto) {
    const item = this.itens.find(i => i.produto.id === p.id);
    if (item) item.quantidade++;
    else this.itens.push({ produto: p, quantidade: 1 });
  }

  // REMOVER: tira o produto do carrinho por completo, não importa a quantidade.
  // .filter() mantém todos os itens cujo id é DIFERENTE (!==) do id removido.
  remover(id: number) {
    this.itens = this.itens.filter(i => i.produto.id !== id);
  }

  // DIMINUIR (botão "−"): se tem mais de 1 unidade, diminui 1;
  // se só tem 1, remove o item do carrinho (não deixa a quantidade chegar a 0).
  diminuir(id: number) {
    const item = this.itens.find(i => i.produto.id === id);
    if (item) {
      if (item.quantidade > 1) item.quantidade--;
      else this.remover(id);
    }
  }

  // TOTAL EM REAIS: soma (preço × quantidade) de cada item.
  // .reduce() percorre o array acumulando um valor:
  //   s = soma acumulada até agora (começa em 0, o último argumento)
  //   i = item atual
  // Ex.: [Jaqueta R$149 × 2, Boina R$45 × 1] → 0 + 298 + 45 = R$ 343
  total() {
    return this.itens.reduce((s, i) => s + i.produto.preco * i.quantidade, 0);
  }

  // QUANTIDADE TOTAL DE PEÇAS: soma as quantidades de todos os itens.
  // É o número que aparece no menu: "Carrinho (3)".
  quantidade() {
    return this.itens.reduce((s, i) => s + i.quantidade, 0);
  }

  // LIMPAR: esvazia o carrinho (botão "Esvaziar carrinho").
  limpar() {
    this.itens = [];
  }
}
