# Uniroomie Design System

Sistema de diseño de **UniRoomie** con una única fuente de verdad de tokens y
componentes para **React (web)** y **React Native / Expo**.

- Tokens puros en TypeScript (`src/tokens/index.ts`) + espejo CSS
  (`src/styles/tokens.css`).
- Componentes nativos theme-aware (`src/native`) para la app `mobile/uniroom`.
- Componentes web originales (DOM/CSS) sin romper su API.

Marca: naranja UniRoomie `#FC5D1F`, azul `#1A2530`, beige `#F5EFEB`.
Tipografía Poppins (fallback Roboto). Modo oscuro con fondo base `#1A2530`
(nunca `#000000`).

## Instalación

```bash
npm install uniroomie-design-system
```

### Móvil (React Native / Expo)

```tsx
import {
  UniThemeProvider,
  Button,
  Input,
  InmuebleCard,
  useUniTheme,
} from "uniroomie-design-system/native";
```

### Web

```tsx
import { Button, Card, lightTheme } from "uniroomie-design-system";
import "uniroomie-design-system/style.css";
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
npm run dev          # demo web (Vite)
npm run typecheck    # TypeScript estricto
npm run build        # web + declarations + native
npm run pack:check   # verifica el contenido del paquete
```

Requisitos: Node.js 18+.
