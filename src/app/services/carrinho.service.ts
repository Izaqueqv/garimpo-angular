import { Injectable } from '@angular/core';
import { Produto } from './produto.service';
@Injectable({ providedIn: 'root' })
export class CarrinhoService {
  itens: { produto: Produto; quantidade: number }[] = [];
  adicionar(p: Produto) {
    const item = this.itens.find(i => i.produto.id === p.id);
    if (item) item.quantidade++;
    else this.itens.push({ produto: p, quantidade: 1 });
  }
  remover(id: number) { this.itens = this.itens.filter(i => i.produto.id !== id); }
  diminuir(id: number) {
    const item = this.itens.find(i => i.produto.id === id);
    if (item) { if (item.quantidade > 1) item.quantidade--; else this.remover(id); }
  }
  total() { return this.itens.reduce((s, i) => s + i.produto.preco * i.quantidade, 0); }
  quantidade() { return this.itens.reduce((s, i) => s + i.quantidade, 0); }
  limpar() { this.itens = []; }
}
