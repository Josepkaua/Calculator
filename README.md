# Calculadora Científica

App de calculadora científica em React Native (Expo) para estudantes e profissionais de exatas — engenharia, física, matemática.

Esta é a **V1**: modo Básico e Científico separados por abas, DEG/RAD, memória (M+/M-/MR/MC), histórico de cálculos, constantes científicas (π, e, c, g, h, Nₐ) e conversor de unidades básico (comprimento, massa, energia, temperatura).

## Rodando o projeto

```bash
npm install
npx expo start
```

No terminal do Expo, use `w` para abrir no navegador, ou escaneie o QR code com o app Expo Go no celular.

## Estrutura

- `src/app/` — telas (rotas do Expo Router): `index.tsx` (Básico), `scientific.tsx` (Científico), `converter.tsx` (Conversor).
- `src/context/CalculatorContext.tsx` — estado global (expressão, memória, histórico, modo de ângulo).
- `src/lib/calcEngine.ts` — motor de expressão (mathjs), com DEG/RAD e constantes científicas.
- `src/lib/unitConversions.ts` — conversor de unidades.
- `src/components/` — Display, teclados (Básico/Científico), modais de histórico e constantes.

## Próximos passos (fora do escopo da V1)

RPN opcional, números complexos, conversão de bases numéricas, matrizes/vetores, gráficos 2D/3D, formulário de fórmulas por matéria, CAS leve (derivadas/integrais) — ver o brief de projeto completo para o roadmap V2/V3.
