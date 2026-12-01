/*
 * =====================================================================
 * produto.service.ts — SERVICE DE PRODUTOS (regras de negócio + dados)
 * =====================================================================
 * O que é um SERVICE?
 *   É uma classe que guarda DADOS e REGRAS que várias páginas precisam usar.
 *   Assim a lógica fica em um lugar só, e as páginas (componentes) cuidam
 *   apenas de mostrar a tela. Ex.: o Catálogo, a Lista, o Detalhe e o
 *   Gerenciar usam este mesmo service para ler e alterar os produtos.
 *
 * O que são MOCK OBJECTS?
 *   "Mock" = dados de mentira/simulados. Como ainda não temos API nem banco
 *   de dados, os produtos ficam em um array aqui dentro. Por isso, se a
 *   página for recarregada (F5), tudo volta ao estado inicial.
 *
 * [Requisitos do trabalho: service com regras de negócio, mock objects]
 * =====================================================================
 */
import { Injectable } from '@angular/core';

// INTERFACE: define o "formato" que todo produto precisa ter.
// É como um contrato: o TypeScript acusa erro se faltar algum campo ou se o tipo estiver errado
// (por exemplo, colocar texto no preço).
// "export" permite que outros arquivos importem e usem esta interface.
export interface Produto {
  id: number;         // número único de cada produto (identificador)
  nome: string;
  categoria: string;  // Roupas, Casacos, Acessórios ou Calçados
  tamanho: string;    // string porque pode ser "M", "38" ou "Único"
  preco: number;
  imagem: string;     // nome do arquivo em public/img, SEM o ".jpg"
  descricao: string;
}

// @Injectable({ providedIn: 'root' }) diz ao Angular:
// "crie UMA única instância deste service e compartilhe com a aplicação inteira".
// Por isso, se o Gerenciar cadastrar um produto, ele aparece também no Catálogo e na Lista:
// todas as páginas estão usando o MESMO objeto e o MESMO array.
@Injectable({ providedIn: 'root' })
export class ProdutoService {
  // MOCK OBJECTS: lista de produtos fictícios (Produto[] = "array de Produto").
  // "private" = só este service pode mexer diretamente no array. As páginas precisam
  // usar os métodos abaixo (listar, adicionar, excluir...), o que mantém as regras organizadas.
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

  // ---------------------------------------------------------------
  // MÉTODOS (as "regras de negócio"). Formam um CRUD:
  //   Create = adicionar | Read = listar/buscar/pesquisar | Update = atualizar | Delete = excluir
  // ---------------------------------------------------------------

  // LISTAR: devolve todos os produtos. Usado na Lista de peças e no Gerenciar.
  listar(): Produto[] {
    return this.produtos;
  }

  // BUSCAR: encontra UM produto pelo id. Usado na página de detalhe (/produtos/:id).
  // .find() percorre o array e devolve o primeiro item que satisfaz a condição.
  // O retorno é "Produto | undefined" porque, se o id não existir, não há produto para devolver.
  buscar(id: number): Produto | undefined {
    return this.produtos.find(p => p.id === id);
  }

  // PESQUISAR: filtra os produtos pelo texto digitado na busca do Catálogo.
  //   1. trim() tira espaços do começo e do fim; toLowerCase() deixa tudo minúsculo,
  //      assim "JAQUETA" e "jaqueta" dão o mesmo resultado.
  //   2. Junta nome + categoria + tamanho em um texto só e verifica se ele contém (includes)
  //      o termo pesquisado. Assim dá para buscar por "jaqueta", "casacos" ou "M".
  //   3. .filter() devolve um NOVO array só com os produtos que passaram no teste.
  // Se a busca estiver vazia, todo texto "contém" uma string vazia, então todos aparecem.
  pesquisar(texto: string): Produto[] {
    const termo = texto.trim().toLowerCase();
    return this.produtos.filter(p => (p.nome + ' ' + p.categoria + ' ' + p.tamanho).toLowerCase().includes(termo));
  }

  // ADICIONAR (cadastrar): gera um id novo para o produto e coloca no fim do array (push).
  adicionar(produto: Produto): void {
    produto.id = this.proximoId();
    this.produtos.push(produto);
  }

  // ATUALIZAR (editar): procura a POSIÇÃO do produto no array pelo id (findIndex)
  // e troca o produto antigo pelo novo.
  // findIndex devolve -1 quando não encontra, por isso a verificação "indice !== -1".
  atualizar(produtoAtualizado: Produto): void {
    const indice = this.produtos.findIndex(p => p.id === produtoAtualizado.id);
    if (indice !== -1) {
      this.produtos[indice] = produtoAtualizado;
    }
  }

  // EXCLUIR: cria um novo array com todos os produtos MENOS o que tem o id informado.
  excluir(id: number): void {
    this.produtos = this.produtos.filter(p => p.id !== id);
  }

  // Calcula o próximo id disponível: pega o MAIOR id existente e soma 1.
  //   .map(p => p.id)  → transforma a lista de produtos em uma lista só de ids: [1, 2, 3...]
  //   Math.max(...)    → o "..." (spread) espalha o array como argumentos e retorna o maior valor
  // Se não houver nenhum produto, começa do 1.
  // (condição ? valorSeVerdadeiro : valorSeFalso) é o OPERADOR TERNÁRIO, um if/else em uma linha.
  // "private" porque só o próprio service precisa usar este método.
  private proximoId(): number {
    return this.produtos.length > 0
      ? Math.max(...this.produtos.map(p => p.id)) + 1
      : 1;
  }
}
