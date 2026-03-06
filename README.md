## Aditio – SaaS Calculator

Aditio é uma calculadora premium construída com Astro e Tailwind, pensada para demonstrar um modelo de SaaS baseado em planos (bronze, prata e ouro) e desbloqueio progressivo de funcionalidades.

O foco é **mobile-first**, com um layout escuro elegante e uma tela de pricing inspirada em apps de assinatura.

---

## Como rodar o projeto

Na raiz do projeto:

```bash
npm install
npm run dev
```

Por padrão o app sobe em `http://localhost:4321`.

Build de produção:

```bash
npm run build
npm run preview
```

---

## Regras de negócio dos planos

### Plano Bronze (free)

- **Operações liberadas**: apenas **soma**.
- **Limite diário**: **5 somas por dia**.
- **Tema**: layout **branco com fundo preto** (tema fixo, sem troca).
- **UI**:
  - Botões de subtração, multiplicação, divisão, fração, decimal e porcentagem aparecem desabilitados.
  - Ao atingir o limite de somas diárias e tentar calcular outra soma, a calculadora mostra uma mensagem sugerindo upgrade para Prata/Ouro.

### Plano Prata (pago)

- **Operações liberadas**:
  - Soma ilimitada.
  - Subtração ilimitada.
  - **Não** possui multiplicação e divisão.
  - Fração/decimal/porcentagem desabilitados.
- **Tema**:
  - Pode escolher entre **Light** e **Dark**.
- **Preço**:
  - `R$ 5,00 / mês` ou `R$ 50,00 / ano` (valores apenas demonstrativos).

### Plano Ouro (pago)

- **Operações liberadas (ilimitadas)**:
  - Soma, subtração, multiplicação, divisão.
  - Cálculo com **fração, decimal e porcentagem**.
- **Tema**:
  - Pode escolher entre **Light** e **Dark**.
- **Preço**:
  - `R$ 10,00 / mês` ou `R$ 100,00 / ano` (demonstrativo).

---

## Comportamento da calculadora

### Montagem da expressão

- O display mostra sempre a **expressão completa que o usuário está montando**, por exemplo:
  - `7 + 7 + 9 + 1`
- Ao clicar nos botões numéricos e de operação:
  - A expressão é **apenas montada**, **sem executar o cálculo**.
  - Vários termos em sequência são suportados (ex.: `7 + 7 + 9 + 1`).

### Execução do cálculo

- **O cálculo só é executado quando o usuário clica no botão `=`**.
- Nesse momento:
  - A expressão é avaliada da esquerda para a direita com base nas operações permitidas pelo plano atual.
  - O display passa a mostrar algo como:
    - `7 + 7 + 9 + 1 = 24`.
  - No plano Bronze, a operação de soma é contabilizada no limite diário (5 somas/dia).

### Limite de somas no plano Bronze

- A contagem de somas é feita **por dia**:
  - Persistida em `localStorage` (chave `saas-calculator:user-state:v1`).
  - Reset automático quando o dia muda.
- Sempre que uma expressão que contém **pelo menos uma soma** é confirmada com `=` no plano Bronze:
  - O contador diário é incrementado.
  - Ao ultrapassar o limite de 5, novas somas são bloqueadas com uma mensagem de erro/upgrade.

---

## Estrutura principal de código

- `src/pages/index.astro`
  - Página principal da calculadora.
  - Contém o layout mobile-first da calculadora, a seção de planos e toda a lógica de front-end em um `<script type="module">`.
  - Implementa:
    - Montagem da expressão (`operands` + `operations`).
    - Regras de qual operação é permitida em cada plano.
    - Contagem de somas diárias para o plano Bronze.
    - Troca de temas Light/Dark (para planos Prata e Ouro).

- `src/layouts/Layout.astro`
  - Layout base do app, aplicando classes de tema (`theme-light`, `theme-dark`, `theme-bronze`) via `body`.

- `src/styles/global.css`
  - Configuração do Tailwind (`@tailwind base/components/utilities`).
  - Classes de tema:
    - `theme-light`
    - `theme-dark`
    - `theme-bronze`

- `src/lib/plans.ts` (para uso de lógica compartilhada/TS)
  - Define `PlanId`, `ThemeMode` e a configuração dos planos (`PLANS`), com:
    - Operações permitidas.
    - Limites de soma.
    - Preços mensais/anuais.

- `src/lib/userState.ts`
  - Helper TypeScript para gerenciar o estado do usuário:
    - `currentPlan`, `currentTheme`, `billingPeriod`.
    - `dailyAdditionsCount` e `lastResetDate`.
  - Lê e grava o estado em `localStorage`.

---

## Fluxo de upgrade de plano

- A seção de planos em `index.astro` mostra três cards:
  - **O Adicionador • Bronze**
  - **O Subtrator • Prata**
  - **O Matemático • Ouro**
- Cada card possui um botão:
  - `data-select-plan="bronze" | "prata" | "ouro"`.
- Ao clicar:
  - O estado do usuário é atualizado para o plano selecionado.
  - A UI da calculadora é ajustada de acordo com as permissões desse plano.
  - Uma mensagem de feedback é exibida (por exemplo: “Plano Ouro simulado: todas as operações liberadas e ilimitadas.”).

---

## Tecnologias

- **Astro 5**
- **Tailwind CSS**
- JavaScript vanilla para a lógica da calculadora e dos planos.

