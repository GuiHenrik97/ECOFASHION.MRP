x# Especificações Do Projeto

<span style="color:red">Pré-requisitos: <a href="1-Contexto.md"> Documentação de Contexto</a></span>

> Apresente uma visão geral do que será abordado nesta parte do
> documento, enumerando as técnicas e/ou ferramentas utilizadas para
> realizar a especificações do projeto

## Personas
**1: Dona Teresa – A Gestora da Confecção Familiar**
- Idade: 56 anos
- Função: Proprietária de uma confecção familiar com 5 funcionários
- Localização: Interior de Minas Gerais

Perfil:

- Trabalha com costura há mais de 30 anos.
- Usa papel, planilhas simples e o "caderninho" para anotar pedidos e controlar tecidos.
- Tem dificuldade com tecnologia, mas está aberta a aprender se for algo prático.

Desafios:

- Perde tecido por falta de cálculo correto.
- Compra mais do que precisa por medo de faltar.
- Não sabe quanto exatamente gasta por peça produzida.

Objetivos:

- Reduzir desperdício.
- Ter um sistema simples que mostre o que precisa comprar e quando.
- Organizar melhor sua produção com base nos pedidos.

**2: Júlia – A Fundadora de uma Marca Sustentável**
- Idade: 32 anos
- Função: Criadora de uma marca de moda ecológica (startup com 3 funcionários)
- Localização: São Paulo – SP

Perfil:

- Formada em design de moda com especialização em sustentabilidade.
- Usa redes sociais para divulgar suas coleções pequenas (slow fashion).
- Preza por desperdício zero e rastreabilidade da cadeia produtiva.

Desafios:

- Precisa calcular com precisão a matéria-prima de coleções cápsula.
- Não tem tempo para planilhas complexas.
- Quer alinhar produção e propósito sem aumentar custos.

Objetivos:

- Integrar os pedidos ao planejamento de compras de tecido.
- Otimizar cada metro de matéria-prima.
- Ter relatórios simples sobre consumo e sobras.

**3: João – O Assistente de Produção Multitarefa**
- Idade: 24 anos
- Função: Auxiliar na gestão de produção de uma pequena fábrica urbana
- Localização: Salvador – BA

Perfil:

- Aprendeu na prática, sem formação formal em moda ou gestão.
- Usa o celular para tudo: WhatsApp, Google Drive e apps simples.
- Faz controle manual de pedidos e materiais, mas sente que poderia melhorar.

Desafios:

- Erros na contagem de tecidos causam atrasos.
- Fica sobrecarregado tentando fazer tudo sozinho.
- Falta visibilidade clara do que está sobrando ou faltando.

Objetivos:

- Automatizar o controle de matéria-prima.
- Ter alertas de compra e consumo.
- Ganhar tempo para focar em outras tarefas da produção.
  
## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 |
|--------------------|------------------------------------|----------------------------------------|
|Júlia (Fundadora sustentável)  | Calcular a quantidade de tecido necessária por pedido    | Planejar a compra de forma precisa e evitar desperdício      |
|Dona Teresa (Gestora familiar) | Gerar uma estimativa de consumo total para uma leva de produção | Comprar só o necessário e economizar |
|João (Assistente) | Ter sugestões automáticas de corte ou aproveitamento de tecido | Reduzir sobras e tornar a produção mais eficiente |

> Apresente aqui as histórias de usuário que são relevantes para o
> projeto de sua solução. As Histórias de Usuário consistem em uma
> ferramenta poderosa para a compreensão e elicitação dos requisitos
> funcionais e não funcionais da sua aplicação. Se possível, agrupe as
> histórias de usuário por contexto, para facilitar consultas
> recorrentes à essa parte do documento.
>
> **Links Úteis**:
> - [Histórias de usuários com exemplos e template](https://www.atlassian.com/br/agile/project-management/user-stories)
> - [Como escrever boas histórias de usuário (User Stories)](https://medium.com/vertice/como-escrever-boas-users-stories-hist%C3%B3rias-de-usu%C3%A1rios-b29c75043fac)

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto.

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-----------------------------------------|----|
|RF-001 | Permitir que o usuário cadastre um pedido informando o produto e a quantidade |	ALTA |
|RF-002 |	Armazenar os pedidos inseridos em um array para uso interno do sistema | ALTA |
|RF-003	| Permitir visualizar uma lista com todos os pedidos registrados |	MÉDIA |
|RF-004	| Utilizar uma ficha técnica para cada produto contendo a proporção de insumos necessários |	ALTA |
|RF-005	| Calcular automaticamente a quantidade total de cada insumo com base nos pedidos |	ALTA |
|RF-006	| Exibir o resultado do cálculo de insumos de forma clara (ex: metros de tecido, botões) |	ALTA |
|RF-007	| Permitir limpar a lista de pedidos e/ou recalcular os insumos	| MÉDIA |


### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RF-001 | O sistema deve ser acessível por meio de navegadores modernos (ex: Chrome, Firefox) |	ALTA |
|RF-002 |	O tempo de resposta das ações (como adicionar pedidos e calcular insumos) deve ser inferior a 5 segundo | ALTA |
|RF-003	| O sistema deve ter uma interface simples e intuitiva, acessível para usuários com pouca familiaridade com tecnologia | ALTA |
|RF-004	| O sistema deve armazenar os dados em memória temporária (sem banco de dados) para uso local e simulado | MÉDIA |
|RF-005	| As mensagens de erro devem ser claras e informar o usuário sobre como corrigir entradas inválidas | MÉDIA |
|RF-006	| O sistema deve funcionar corretamente mesmo com até 100 pedidos registrados em uma única sessão | MÉDIA |



## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |


> Enumere as restrições à sua solução. Lembre-se de que as restrições
> geralmente limitam a solução candidata.
> 
> **Links Úteis**:
> - [O que são Requisitos Funcionais e Requisitos Não Funcionais?](https://codificar.com.br/requisitos-funcionais-nao-funcionais/)
> - [O que são requisitos funcionais e requisitos não funcionais?](https://analisederequisitos.com.br/requisitos-funcionais-e-requisitos-nao-funcionais-o-que-sao/)
