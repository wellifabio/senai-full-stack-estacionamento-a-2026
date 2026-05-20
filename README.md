# 🚗 Sistema de Estacionamento - Full Stack

## Sobre o Projeto

O Sistema de Estacionamento é uma aplicação web desenvolvida para controle de veículos e suas estadias em um estacionamento.

O sistema permite:

- cadastro de veículos;
- listagem de veículos;
- exclusão de veículos;
- registro de entrada de estadias;
- finalização de estadias;
- cálculo automático do valor total baseado no tempo estacionado.

---

# ⚙️ Tecnologias Utilizadas

- Node.js
- Express
- Prisma ORM
- MySQL
- HTML
- CSS
- JavaScript

---

# 📋 Funcionalidades

## Veículos
- Cadastro de veículos
- Listagem de veículos
- Exclusão de veículos
- Associação com estadias

## Estadias
- Cadastro de estadias (entrada automática)
- Listagem de estadias ativas e finalizadas
- Finalização de estadia
- Cálculo automático do valor total

---

# 🧠 Regras de Negócio

- Cada veículo pode possuir várias estadias
- A entrada da estadia é gerada automaticamente pelo banco de dados
- A saída é preenchida somente ao finalizar a estadia
- O valor total é calculado com base no tempo de permanência e valor por hora
- Somente o atendente utiliza o sistema (sem login)

---

# Casos de Uso

- Cadastrar veículos
- Consultar veículos
- Remover veículos
- Iniciar estadia
- Finalizar estadia
- Consultar histórico de estadias

# Prints do Sistema

## Página de Cadastro de Veículos

![Tela Inicial](api/assets/cadastro.png)

## Controle de Estadias

![Inscrições](api/assets/controle.png)


---

# Como Executar

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   npx prisma migrate dev
   npm run dev

---

# Desenvolvido por Letícia Corrêa 💜

Projeto acadêmico desenvolvido com HTML, CSS e JavaScript.

