# ESTACIONAMENTO ACME WEB
Situação de Aprendizagem - Full-stack (Node.JS, JavaSript, VsCode, ORM Prisma, Insomnia)
## Contextualização
O ESTACIONAMENTO ACME tem atuado em nossa cidade com ótimo atendimento e segurança, é nosso cliente e necessita de um sistema Web para registro dos estacionamentos diários.<br>O P.O. após uma visita ao cliente, elaborou o DER e UML DC(Diagrama de Classes) a seguir e elencou os requisitos funcionais.<br>
![DER e DC] 

## Desafios
- 1 Faça **fork** deste repositório e clone na sua estação de trabalho.
- 2 Desenvolva um sistema **WEB full-stack** conforme **regras de negócio, requisitos e casos de teste** a seguir.
- 3 Faça commits constantes das suas atualizações, informando o que for feito
- 4 Ao concluir faça um **pull request**

### Regras de negócio
- [RN001] Todos os **veículos** evem ser cadastrados em um banco de dados
- [RN002] Neste momento não é necessário controle de acesso, pois o sistema será utilizado pelo somente **atendente** e instalado somente em seu computador.
- [RN003] As vezes que o veículo estacionar será chamado de **estadia** e será atrelada ao veículo, na entrada a data de saída e o valor ficarão em branco, ao saír os campos saida e valorTotal deve ser gerados e calculados.
- [RN004] O sistema deve possuir uma UI Web para o atendente cadastrar os veículos e as estadias.

### Requisitos funcionais
- [RF001] O sistema deve permitir o CRUD de veículos.
    - [RF001.1] Os campos cor e ano não são obrigatórios, podem ser nulos.
    - [RF001.2] Ao enviar a placa de um veículo deve retornar os dados específicos e seus **estacionamentos**.
- [RF002] O sistema deve permitir o CRUD de estadias (estacionamentos).
    - [RF002.1] O sistema deve associar a estadia a um veículo.
    - [RF002.2] Ao cadastrar uma nova estadia **create** no controller, a data e hora da **entrada** deve ser gerada pelo Banco de Dados @dedault(now()).
    - [RF002.3] Ao cadastrar uma nova estadia **create** no controller, a **saida**, pode ser nula **"?"** pois será preenchida na rota **update** quando o veículo saír do estacionamento.
    - [RF002.4] Ao cadastrar uma nova estadia **create** no controller, o **valorTotal**, deve ser nulo **"?"** pois será calculado na rota **update** quando o veículo saír do estacionamento.
    - [RF002.5] Se ao realizar **update** o campo **saida** for enviado/preenchido o sistema deve calcular a **valorTotal** com a formula **"valorHora * (saida - entrada)"**.

### Requisitos não funcionais
- [NF001] A API deve ser desenvolvida para responder tanto a UI Web como a futuros aplicativos.
- [NF002] A UI pode ser desenvolvida com ou sem frameworks como bootstrap por exemplo.
- [NF003] A documentação deve conter os três diagramas da UML [DC (Diagrama de Classes), DCU (Diagrama de Casos de Uso) e DA (Diagrama de Atividades)]
- [NF004] O Reqdme.md principal do projeto deve conter esta documentação acrecida da lista das tecnologias utilizadas e um passo a passo de como executar e testar.

### Casos de teste: Ponto a Ponto
- [CT001] Deve ser cadastrado pelo menos 5 veículos.
    - [CT001.1] Pelo menos dois veículos devem ter ano e cor cadastrados.
- [CT002] Cadastre, altere e exclua um veículo.
- [CT003] Cadastre uma estadia para cada veículo.
    - [CT003.1] Pelo menos dois veículos devem ter duas ou mais Estadias cadastradas.
- [CT004] Cadastre, altere e exclua uma estadia.
- [CT005] Altere pelo menos duas estadias preenchendo a **saida** e verificando se calcula o **valorTotal**.

## Tecnologias

## Passo a Passo de como executar e testar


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

