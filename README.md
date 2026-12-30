# Sistema de Pedidos

## Sobre o projeto

Este é meu primeiro projeto desenvolvido manualmente, sem utilização de inteligência artificial para escrever o código, com o objetivo de praticar, consolidar e aprimorar os conhecimentos adquiridos durante meus estudos na faculdade de Engenharia de Software e nas experiências do ambiente de trabalho.

O projeto consiste em um sistema simples de cadastro e visualização de pedidos, desenvolvido para colocar em prática conceitos fundamentais do desenvolvimento Front-end.

## Fluxo de funcionamento

A aplicação é dividida em quatro telas principais, controladas por meio do estado `screen`, utilizando o hook `useState`.

- **Tela inicial (`homeScreen`):** apresenta as opções para realizar um novo pedido ou visualizar um pedido já cadastrado.
- **Tela de cadastro (`registrationScreen`):** permite inserir o nome do cliente, nome do produto, quantidade e valor unitário. Ao finalizar, os dados são armazenados no estado do componente principal e o usuário é direcionado para a tela de confirmação.
- **Tela de confirmação (`confirmed`):** informa que o pedido foi realizado com sucesso e oferece a opção de visualizar o pedido ou retornar à tela inicial.
- **Tela de visualização (`viewScreen`):** apresenta as informações do pedido armazenado. Caso ainda não exista um pedido cadastrado, exibe uma mensagem informativa.

A navegação entre as telas acontece por meio de funções passadas como propriedades (Props) entre os componentes. Os dados do pedido são armazenados no componente principal e compartilhados com os componentes filhos quando necessário.

## Tecnologias e recursos utilizados

- **React:** desenvolvimento da interface por meio de componentes.
- **TypeScript:** tipagem de variáveis, objetos, funções e propriedades.
- **Vite:** ferramenta utilizada para inicialização e execução do projeto.
- **HTML:** estruturação dos elementos da interface.
- **CSS:** estilização da aplicação.

## Conceitos praticados

- Criação e organização de componentes.
- Utilização de `useState` para gerenciamento de estados.
- Criação de tipos personalizados com `type`.
- Tipagem de objetos e funções com TypeScript.
- Passagem de propriedades (Props) entre componentes.
- Desestruturação de propriedades.
- Manipulação de eventos com `onClick` e `onChange`.
- Renderização condicional.
- Utilização de operadores ternários.
- Comunicação entre componentes pai e filho.

## Melhorias futuras

Algumas melhorias iniciais para evoluções futuras do projeto:

- **Cálculos matemáticos**: Essa melhoria permitirá aprofundar o uso de operações matemáticas e conversão de tipos no TypeScript.

- **React Router**: implementar rotas para controlar a navegação entre as páginas, substituindo o gerenciamento manual das telas por meio de estados.

- **Melhorias na interface**: desenvolver uma estilização mais completa e responsiva para proporcionar uma melhor experiência de uso.

## Objetivo

Mais do que desenvolver uma aplicação funcional, este projeto representa uma etapa importante do meu aprendizado, buscando desenvolver autonomia na escrita de código, raciocínio lógico e compreensão dos conceitos utilizados no desenvolvimento de aplicações React com TypeScript.