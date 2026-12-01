/*
 * =====================================================================
 * gerenciar.ts — CADASTRAR, EDITAR E EXCLUIR PRODUTOS (rota "/gerenciar")
 * =====================================================================
 * É a "área administrativa" da loja. Tem duas partes:
 *   1. Um FORMULÁRIO que serve tanto para cadastrar quanto para editar.
 *   2. A LISTA dos produtos cadastrados, com botões Editar e Excluir.
 *
 * Como o formulário sabe se está cadastrando ou editando?
 *   Pela variável "editando" (true/false). Ela muda o texto do botão e
 *   decide se o salvar() chama adicionar() ou atualizar() no service.
 *
 * Conceitos para mostrar ao professor nesta página:
 *   - Formulário com [(ngModel)] (two-way binding) em cada campo
 *   - (ngSubmit) para enviar o formulário
 *   - Validação simples com mensagem de erro (@if)
 *   - ngOnInit e leitura de query params da URL
 *   - Todas as operações do CRUD chamando o ProdutoService
 * =====================================================================
 */
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Produto, ProdutoService } from '../services/produto.service';
import { CurrencyPipe } from '@angular/common';


@Component({
  standalone: true,
  imports: [FormsModule, CurrencyPipe],
  template: `
    <section class="conteudo">
      <span class="etiqueta">ÁREA ADMINISTRATIVA</span>
      <h1>Gerenciar produtos</h1>
      <p>Cadastre, edite ou exclua produtos do catálogo.</p>

      <!--
        (ngSubmit)="salvar()": quando o formulário é enviado (botão submit ou Enter),
        o Angular chama o método salvar() em vez de recarregar a página.
      -->
      <form class="formulario" (ngSubmit)="salvar()">
        <!--
          Cada campo usa [(ngModel)]="produto.ALGUMA_COISA" (TWO-WAY BINDING):
          o que o usuário digita vai direto para o objeto "produto" no TypeScript,
          e quando clicamos em "Editar", os dados do produto aparecem nos campos.
          O atributo "name" é obrigatório quando usamos ngModel dentro de um <form>.
        -->
        <label>Nome do produto
          <input name="nome" [(ngModel)]="produto.nome" required>
        </label>
        <label>Categoria
          <select name="categoria" [(ngModel)]="produto.categoria">
            <option>Roupas</option><option>Casacos</option><option>Acessórios</option><option>Calçados</option>
          </select>
        </label>
        <label>Tamanho
          <input name="tamanho" [(ngModel)]="produto.tamanho" required>
        </label>
        <label>Preço (R$)
          <!-- type="number" faz o ngModel guardar o valor como número, não como texto -->
          <input name="preco" type="number" min="1" [(ngModel)]="produto.preco" required>
        </label>
        <label>Imagem (nome do arquivo, sem .jpg)
          <input name="imagem" [(ngModel)]="produto.imagem" placeholder="Ex.: jaqueta-jeans" required>
        </label>
        <label>Descrição
          <input name="descricao" [(ngModel)]="produto.descricao">
        </label>

        <!-- Mensagem de erro: só aparece quando a variável "erro" é true (validação falhou) -->
        @if (erro) { <p class="erro">Preencha nome, tamanho, imagem e um preço maior que zero.</p> }

        <div class="acoes">
          <!-- OPERADOR TERNÁRIO no HTML: o texto do botão muda se estamos editando ou cadastrando -->
          <button class="botao" type="submit">{{ editando ? 'Salvar alterações' : 'Cadastrar produto' }}</button>
          <!-- O botão Cancelar só aparece durante a edição.
               type="button" evita que ele envie o formulário. -->
          @if (editando) { <button class="botao secundario" type="button" (click)="limpar()">Cancelar</button> }
        </div>
      </form>

      <h2>Produtos cadastrados</h2>
      <div class="lista">
        <!-- @for repete uma linha para cada produto, com os botões Editar e Excluir -->
        @for (item of produtos.listar(); track item.id) {
          <div class="linha-produto">
            <span><strong>{{ item.nome }}</strong> — {{ item.preco | currency:'BRL' }}</span>
            <div>
              <button class="link" (click)="editar(item)">Editar</button>
              <button class="link excluir" (click)="excluir(item.id)">Excluir</button>
            </div>
          </div>
        }
      </div>
    </section>
  `
})
// "implements OnInit" = esta classe promete ter o método ngOnInit(),
// que o Angular chama automaticamente quando a página é aberta.
export class Gerenciar implements OnInit {
  produtos = inject(ProdutoService);

  // true = o formulário está editando um produto existente
  // false = o formulário está cadastrando um produto novo
  editando = false;

  // true = mostra a mensagem de erro de validação
  erro = false;

  // Objeto ligado aos campos do formulário. Começa com um produto "em branco".
  produto: Produto = this.novoProduto();

  // ActivatedRoute: dá acesso às informações da URL atual (incluindo os query params "?editar=3").
  private rota = inject(ActivatedRoute);

  // Ao vir da página de detalhe (/gerenciar?editar=ID), já abre o produto para edição.
  // Passo a passo:
  //   queryParamMap.get('editar') → lê o valor de "?editar=3" da URL (texto "3", ou null se não houver)
  //   Number(...)                 → converte para número
  //   produtos.buscar(...)        → procura o produto com esse id
  //   if (item)                   → se encontrou, preenche o formulário com ele
  // Se a pessoa abriu /gerenciar direto pelo menu, não há "editar" na URL, nada é encontrado
  // e o formulário continua vazio, pronto para um cadastro novo.
  ngOnInit(): void {
    const item = this.produtos.buscar(Number(this.rota.snapshot.queryParamMap.get('editar')));
    if (item) this.editar(item);
  }

  // Cria um produto "em branco" com valores padrão, usado para limpar o formulário.
  // O id 0 é provisório: o id de verdade é gerado pelo service na hora de cadastrar.
  novoProduto(): Produto {
    return { id: 0, nome: '', categoria: 'Roupas', tamanho: 'M', preco: 0, imagem: '', descricao: '' };
  }

  // Chamado quando o formulário é enviado.
  salvar(): void {
    // VALIDAÇÃO: "erro" fica true se QUALQUER condição for verdadeira (|| = "ou"):
    //   !this.produto.nome  → nome vazio (o "!" inverte: texto vazio vira true)
    //   preco <= 0          → preço zero ou negativo
    //   etc.
    this.erro = !this.produto.nome || !this.produto.tamanho || this.produto.preco <= 0 || !this.produto.imagem;
    // Se tem erro, "return" para a função aqui e nada é salvo (a mensagem de erro aparece na tela).
    if (this.erro) return;

    // Decide entre EDITAR (atualizar) ou CADASTRAR (adicionar), conforme o modo do formulário.
    if (this.editando) {
      this.produtos.atualizar(this.produto);
    } else {
      this.produtos.adicionar(this.produto);
    }
    // Depois de salvar, volta o formulário ao estado inicial.
    this.limpar();
  }

  // Coloca um produto no formulário para edição.
  // { ...item } cria uma CÓPIA do produto (operador spread).
  // Por que copiar? Se usássemos o próprio objeto, cada letra digitada já mudaria o produto
  // na lista, antes de clicar em "Salvar". Com a cópia, a lista só muda ao salvar,
  // e "Cancelar" descarta as alterações.
  editar(item: Produto): void {
    this.produto = { ...item };
    this.editando = true;
  }

  // Exclui um produto depois de pedir confirmação.
  // confirm() abre uma caixa do navegador com "OK" e "Cancelar"; devolve true se clicar em OK.
  excluir(id: number): void {
    if (confirm('Deseja excluir este produto?')) {
      this.produtos.excluir(id);
      // Se o produto excluído era o que estava aberto no formulário, limpa o formulário.
      if (this.produto.id === id) this.limpar();
    }
  }

  // Volta o formulário ao estado inicial: campos vazios, modo cadastro e sem erro.
  limpar(): void {
    this.produto = this.novoProduto();
    this.editando = false;
    this.erro = false;
  }
}
