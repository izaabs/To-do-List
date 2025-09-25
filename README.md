#  📆API REST de Gerenciamento de Tarefas (To-do List)

## 1. Descrição do Projeto

Este projeto consiste em uma API REST simples para gerenciar uma lista de tarefas, desenvolvida individualmente utilizando **Node.js** e o framework **Express**.

A API implementa as funcionalidades básicas de CRUD (Criar, Listar, Atualizar e Deletar). As tarefas são armazenadas **exclusivamente em memória** (sem uso de banco de dados, conforme o requisito da tarefa), e a comunicação entre cliente e servidor é feita via JSON.

O projeto segue a estrutura modular e organizada aprendida em sala, com a lógica de negócio separada em `src/routes.js`.

---

## 2. Pré-requisitos

Para rodar esta aplicação localmente, você precisa ter instalado:
* **Node.js** e **npm** (Node Package Manager).

---

## 3. Instruções para Instalar as Dependências

1.  Navegue até a pasta raiz do projeto no seu terminal.
2.  Instale o framework Express:
    ```bash
    npm install
    ```

---

## 4. Comando para Iniciar o Servidor

Após a instalação, inicie o servidor com o seguinte comando:

```bash
node server.js
```
O servidor estará rodando em `http://localhost:3000`.

---

## 5. Rotas Disponíveis da API
A API expõe as seguintes rotas. O prefixo da API é `/api`.
| Método HTTP | Rota (Endpoint) | Descrição da Funcionalidade |
| :--- | :--- | :--- |
| **POST** | `/api/tarefas` | **Cria** uma nova tarefa na lista. Requer o objeto JSON no corpo da requisição (Body). |
| **GET** | `/api/tarefas` | **Lista** e retorna todas as tarefas atualmente armazenadas em memória. |
| **PUT** | `/api/tarefas/:id` | **Atualiza** uma tarefa existente. O ID da tarefa deve ser passado na URL. Requer um objeto JSON no Body com os campos a serem alterados. |
| **DELETE** | `/api/tarefas/:id` | **Exclui** uma tarefa existente. O ID da tarefa deve ser passado na URL. |

---

## 6. Exemplo de JSON que pode ser usado

O corpo das requisições POST (Criar) e PUT (Atualizar) deve ser enviado no formato JSON (raw).
```JSON
{
    "title": "Exemplo de Título da Tarefa",
    "completed": false
}
```
A propriedade title é obrigatória na criação (POST).

---

## 7. Como testar no Postman (Breve explicação)

Para testar a API, siga os passos abaixo no Postman:

1.  Certifique-se de que o servidor Node.js está rodando, executando o comando: `node server.js`.
2.  Crie uma nova requisição no Postman usando a URL base: `http://localhost:3000`.
3.  Para os métodos **POST** e **PUT**, defina o seguinte no painel de requisição:
    * Vá para a aba **Body**.
    * Escolha a opção **raw**.
    * Selecione o formato **JSON** no dropdown.
    * Insira o JSON de exemplo (item 6).
4.  Defina o método HTTP correto (POST, GET, PUT ou DELETE) e a rota (ex: `/api/tarefas`).
5.  Clique em **Send** e verifique o código de status HTTP na resposta (ex: 201 Created, 200 OK ou 204 No Content) para confirmar o sucesso da operação.

---

## 8. Prints Obrigatórios do Postman

Os testes de cada uma das 4 rotas CRUD (POST, GET, PUT, DELETE) foram realizados e os prints de tela obrigatórios foram salvos na pasta **/prints** localizada na raiz deste projeto.
