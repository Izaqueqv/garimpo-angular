/*
 * =====================================================================
 * app-routing.module.ts — ROTAS DA APLICAÇÃO
 * =====================================================================
 * Uma ROTA liga um endereço (URL) a um componente (página).
 * Exemplo: quando o usuário acessa /carrinho, o Angular mostra o
 * componente Carrinho dentro do <router-outlet> (que fica em app.ts).
 *
 * [Requisito do trabalho: rotas, em um módulo AppRoutingModule]
 * =====================================================================
 */
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home';
import { Catalogo } from './pages/catalogo';
import { Gerenciar } from './pages/gerenciar';
import { ProdutoDetalhe } from './pages/produto';
import { ListaProdutos } from './pages/lista';
import { Carrinho } from './pages/carrinho';

// Tabela de rotas: cada linha é { path: 'endereço', component: PáginaQueAparece }
const routes: Routes = [
  { path: '', component: Home },                       // http://localhost:4200/          → página inicial
  { path: 'produtos', component: Catalogo },           // /produtos                       → catálogo com pesquisa
  // ":id" é um PARÂMETRO DE ROTA: a parte variável da URL.
  // /produtos/5 abre o detalhe do produto de id 5. O componente lê esse número em produto.ts.
  { path: 'produtos/:id', component: ProdutoDetalhe },
  { path: 'gerenciar', component: Gerenciar },         // /gerenciar                      → cadastrar, editar, excluir
  { path: 'lista', component: ListaProdutos },         // /lista                          → peças em formato de lista
  { path: 'carrinho', component: Carrinho },           // /carrinho                       → carrinho de compras
  // '**' = "qualquer outro endereço". Se o usuário digitar uma URL que não existe,
  // ele é redirecionado para a página inicial em vez de ver uma tela em branco.
  // Esta linha precisa ser a ÚLTIMA, porque o Angular confere as rotas de cima para baixo.
  { path: '**', redirectTo: '' }
];

// Módulo responsável pelas rotas da aplicação.
// - RouterModule.forRoot(routes): registra a tabela de rotas acima como as rotas principais do site.
// - scrollPositionRestoration: 'top': ao trocar de página, a tela volta para o topo.
// - exports: [RouterModule]: deixa routerLink, router-outlet etc. disponíveis para quem importar este módulo.
// Ele é ativado no main.ts com importProvidersFrom(AppRoutingModule).
@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
