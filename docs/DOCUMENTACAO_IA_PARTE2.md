# Documentação da Evolução do Projeto — Parte 2 (Nota 2)

## 1. Diagnóstico e Decisões de Melhoria
Após a apresentação da primeira versão do **Sistema de Gestão de Biblioteca**, revisamos o projeto e identificamos melhorias essenciais de usabilidade, persistência e integridade de dados:
- **Sincronização de Empréstimos:** Atualizamos o `schema.prisma` e as rotas da API (`POST` e `PUT`) para persistir os campos opcionais `leitorNome`, `leitorTelefone` e `dataDevolucao`.
- **Fluxo Ágil de Empréstimo e Devolução:** Adicionamos botões dedicados nos cards dos livros (**Emprestar** para livros disponíveis e **Devolver** em um clique para livros emprestados via rota `PATCH`).
- **Busca, Filtros e Alertas Visuais:** Implementamos pesquisa em tempo real por título ou leitor, filtros por status (*Todos*, *Disponíveis*, *Emprestados*), contador de livros emprestados no topo e destaque visual em vermelho (**EM ATRASO**) quando a data limite já passou.
- **Integridade Referencial:** Bloqueamos a exclusão de categorias que ainda possuem livros vinculados.

---

## 2. Histórico de Uso de IA e Validação Técnica

| Funcionalidade / Correção | Prompt / Consulta Utilizada na IA | Como Validamos e Ajustamos |
| :--- | :--- | :--- |
| **Persistência de Empréstimos (`Prisma` + `Express`)** | *"Como atualizar o schema.prisma e as rotas POST/PUT no Express para salvar campos opcionais de empréstimo no PostgreSQL?"* | Executamos `npx prisma migrate dev` no contêiner Docker e validamos a gravação dos dados pelo navegador e Prisma Studio. |
| **Devolução Rápida (`PATCH`)** | *"Crie uma rota PATCH no Express e uma função fetch no frontend para limpar os dados do leitor ao devolver um livro."* | Testamos a devolução em um clique e verificamos a atualização instantânea do contador de livros emprestados. |
| **Alerta Visual de Atraso** | *"Como comparar uma data em string YYYY-MM-DD com a data atual em JavaScript sem erro de fuso horário?"* | Zeramos as horas/minutos da data atual (`setHours(0,0,0,0)`) para destacar apenas prazos vencidos. |
| **Bloqueio de Exclusão de Categoria** | *"Como impedir no Prisma/Express a exclusão de uma categoria que possui livros cadastrados?"* | Usamos `prisma.produto.count` antes do `delete`, retornando status `400` com mensagem amigável exibida na tela. |