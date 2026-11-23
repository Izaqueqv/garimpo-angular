import { Injectable } from '@angular/core';

export interface Produto {
  id: number;
  nome: string;
  categoria: string;
  tamanho: string;
  preco: number;
  imagem: string;
  descricao: string;
}

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  // Para adicionar uma peça, basta copiar uma linha e trocar os dados.
  // As imagens ficam na pasta public/img.
  private produtos: Produto[] = [
    { id: 1, nome: 'Jaqueta jeans', categoria: 'Casacos', tamanho: 'M', preco: 149, imagem: 'jaqueta-jeans', descricao: 'Jaqueta jeans clássica em ótimo estado.' },
    { id: 2, nome: 'Vestido floral', categoria: 'Roupas', tamanho: 'P', preco: 119, imagem: 'vestido-floral', descricao: 'Vestido leve com estampa floral.' },
    { id: 3, nome: 'Luvas de couro', categoria: 'Acessórios', tamanho: 'Único', preco: 89, imagem: 'luvas-couro', descricao: 'Luvas de couro vintage.' },
    { id: 4, nome: 'Calça pantalona', categoria: 'Roupas', tamanho: '38', preco: 129, imagem: 'calca-pantalona', descricao: 'Calça de alfaiataria confortável.' },
    { id: 5, nome: 'Blazer risca de giz', categoria: 'Casacos', tamanho: 'G', preco: 159, imagem: 'blazer-risca', descricao: 'Blazer clássico para diversas ocasiões.' },
    { id: 6, nome: 'Camisa estampada', categoria: 'Roupas', tamanho: 'M', preco: 79, imagem: 'blusa-estampada', descricao: 'Peça estampada com estilo retrô.' },
    { id: 7, nome: 'Blusa de renda', categoria: 'Roupas', tamanho: 'P', preco: 69, imagem: 'blusa-renda', descricao: 'Blusa delicada com detalhes em renda.' },
    { id: 8, nome: 'Camiseta marrom', categoria: 'Roupas', tamanho: 'M', preco: 49, imagem: 'camiseta-marrom', descricao: 'Camiseta básica para o dia a dia.' },
    { id: 9, nome: 'Saia floral', categoria: 'Roupas', tamanho: 'M', preco: 89, imagem: 'saia-floral', descricao: 'Saia com estampa floral.' },
    { id: 10, nome: 'Blazer verde-limão', categoria: 'Casacos', tamanho: 'M', preco: 139, imagem: 'blazer-limao', descricao: 'Blazer colorido e estiloso.' },
    { id: 11, nome: 'Casaco de pelo sintético', categoria: 'Casacos', tamanho: 'G', preco: 179, imagem: 'casaco-pele', descricao: 'Casaco quentinho de pelo sintético.' },
    { id: 12, nome: 'Boina', categoria: 'Acessórios', tamanho: 'Único', preco: 45, imagem: 'boina', descricao: 'Boina para compor looks vintage.' },
    { id: 13, nome: 'Regata bordada', categoria: 'Roupas', tamanho: 'P', preco: 65, imagem: 'regata-bordada', descricao: 'Regata com detalhes bordados.' },
    { id: 14, nome: 'Sandália de salto', categoria: 'Calçados', tamanho: '37', preco: 99, imagem: 'sandalia-salto', descricao: 'Sandália elegante de salto.' },
    { id: 15, nome: 'Sandália casual', categoria: 'Calçados', tamanho: '38', preco: 75, imagem: 'sandalia', descricao: 'Sandália confortável e versátil.' },
    { id: 16, nome: 'Casaco de lã', categoria: 'Casacos', tamanho: 'M', preco: 169, imagem: 'casaco-la', descricao: 'Casaco de lã para dias frios.' },
    { id: 17, nome: 'Jaqueta de couro', categoria: 'Casacos', tamanho: 'G', preco: 189, imagem: 'jaqueta-couro', descricao: 'Jaqueta de couro de segunda mão.' },
    { id: 18, nome: 'Camisa xadrez', categoria: 'Roupas', tamanho: 'G', preco: 85, imagem: 'camisa-xadrez', descricao: 'Camisa xadrez de estilo casual.' },
    { id: 19, nome: 'Vestido verde', categoria: 'Roupas', tamanho: 'M', preco: 109, imagem: 'vestido-verde', descricao: 'Vestido verde para várias ocasiões.' },
    { id: 20, nome: 'Jaqueta com gola', categoria: 'Casacos', tamanho: 'M', preco: 149, imagem: 'jaqueta-gola', descricao: 'Jaqueta com gola destacada.' },
    { id: 21, nome: 'Camisa jeans', categoria: 'Roupas', tamanho: 'M', preco: 95, imagem: 'camisa-jeans', descricao: 'Camisa jeans versátil.' },
    { id: 22, nome: 'Parka', categoria: 'Casacos', tamanho: 'G', preco: 179, imagem: 'parka', descricao: 'Parka confortável para o inverno.' },
    { id: 23, nome: 'Jaqueta com bolsos', categoria: 'Casacos', tamanho: 'M', preco: 135, imagem: 'jaqueta-bolso', descricao: 'Jaqueta com bolsos funcionais.' },
    { id: 24, nome: 'Jaqueta com punhos', categoria: 'Casacos', tamanho: 'P', preco: 129, imagem: 'jaqueta-punho', descricao: 'Jaqueta com acabamento nos punhos.' }
  ];
  listar(): Produto[] {
    return this.produtos;
  }

  buscar(id: number): Produto | undefined {
    return this.produtos.find(p => p.id === id);
  }

  pesquisar(texto: string): Produto[] {
    const termo = texto.trim().toLowerCase();
    return this.produtos.filter(p => (p.nome + ' ' + p.categoria + ' ' + p.tamanho).toLowerCase().includes(termo));
  }

  adicionar(produto: Produto): void {
    produto.id = this.proximoId();
    this.produtos.push(produto);
  }

  atualizar(produtoAtualizado: Produto): void {
    const indice = this.produtos.findIndex(p => p.id === produtoAtualizado.id);
    if (indice !== -1) {
      this.produtos[indice] = produtoAtualizado;
    }
  }

  excluir(id: number): void {
    this.produtos = this.produtos.filter(p => p.id !== id);
  }

  private proximoId(): number {
    return this.produtos.length > 0
      ? Math.max(...this.produtos.map(p => p.id)) + 1
      : 1;
  }
}