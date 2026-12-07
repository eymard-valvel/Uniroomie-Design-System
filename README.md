# Uniroomie Design System

Sistema de diseño de **UniRoomie**: una única implementación de tokens y
componentes theme-aware para **React Native / Expo**.

- Tokens puros en TypeScript (`src/tokens/index.ts`): una sola fuente de verdad.
- Componentes nativos theme-aware en `src/components`.
- Un único entry point (`src/index.ts`) con todos los componentes, el tema y los
  tokens.

Marca: naranja UniRoomie `#FC5D1F`, azul `#1A2530`, beige `#F5EFEB`.
Tipografía Poppins (fallback Roboto). Modo oscuro con fondo base `#1A2530`
(nunca `#000000`).

## Instalación

```bash
npm install uniroomie-design-system
```

### Uso (React Native / Expo)

```tsx
import {
  UniThemeProvider,
  Button,
  Input,
  InmuebleCard,
  useUniTheme,
} from "uniroomie-design-system";
```

## Componentes

**Tema / marca:** `UniThemeProvider`, `useUniTheme`, `useUniTokens`,
`ThemeToggleButton`, `UniRoomieLogo`, `Icon`.

**Core:** `Button`, `AnimatedPressable`, `Input`, `OtpInput`, `Checkbox`,
`RadioButton`, `Toggle`, `Dropdown`, `Card`, `SelectableCard`.

**Dominio / navegación:** `Chip`, `FilterChip`, `ChipGroup`, `Badge`,
`SectionHeader`, `RatingStars`, `InmuebleCard`, `MapPricePin`, `BottomNavBar`,
`TabButton`, `Navbar`, `ConfirmModal`, `BottomSheetModal`, `EmptyState`,
`LoadingOverlay`, `AvatarRow`, `TimelineStep`.

La lista exacta de exports, props y ejemplos de uso está en
[`INTEGRATION_CONTRACT.md`](./INTEGRATION_CONTRACT.md).

## Desarrollo

```bash
npm install
npm run typecheck    # TypeScript estricto
npm run build        # compila JS + declarations a dist/
npm run watch        # compilación incremental durante el desarrollo
npm run pack:check   # verifica el contenido del paquete
```

Requisitos: Node.js 18+.
