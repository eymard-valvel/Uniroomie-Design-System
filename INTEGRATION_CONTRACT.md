# INTEGRATION_CONTRACT — `uniroomie-design-system@0.2.0`

Contrato de integración para el agente que conecta esta librería con
`mobile/uniroom` (React Native + Expo).

> **Regla de oro:** React Native **no** ejecuta CSS ni etiquetas HTML. La app
> móvil debe importar **siempre** desde `uniroomie-design-system/native`.
> La raíz (`uniroomie-design-system`) es la build **web** (DOM/CSS).

---

## 1. Instalación

La app móvil ya debe tener (peer dependencies, **no** se empaquetan en el bundle):

```bash
npm install uniroomie-design-system
# peers requeridos por la build nativa:
npx expo install react-native @expo/vector-icons
```

Fuentes recomendadas (Poppins) para que `fontFamily` resuelva:

```bash
npx expo install @expo-google-fonts/poppins expo-font
```

```tsx
import { useFonts, Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold } from "@expo-google-fonts/poppins";

const [loaded] = useFonts({ Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold });
```

---

## 2. Puntos de entrada

| Entorno | Import | Resolución |
| --- | --- | --- |
| **React Native / Expo** | `import { Button } from "uniroomie-design-system/native"` | `dist/native/native.js` |
| React Native (raíz, Metro) | `import { Button } from "uniroomie-design-system"` | `react-native` campo/condición → build nativa |
| Tokens puros (cualquier entorno) | `import { lightTheme } from "uniroomie-design-system/tokens"` | `dist/native/tokens/index.js` |
| **Web** | `import { Button } from "uniroomie-design-system"` + `import "uniroomie-design-system/style.css"` | `dist/index.js` + CSS |

Campos de `package.json`:

```jsonc
{
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/types/index.d.ts",
  "react-native": "./dist/native/native.js",
  "exports": {
    ".":            { "types": "./dist/types/index.d.ts", "react-native": "./dist/native/native.js", "import": "./dist/index.js", "require": "./dist/index.cjs" },
    "./native":     { "types": "./dist/native/native.d.ts", "react-native": "./dist/native/native.js", "import": "./dist/native/native.js" },
    "./tokens":     { "types": "./dist/native/tokens/index.d.ts", "import": "./dist/native/tokens/index.js" },
    "./style.css":  "./dist/style.css"
  }
}
```

`peerDependencies`: `react`, `react-native`, `@expo/vector-icons`, `react-dom`
(los tres últimos marcados como `optional` para permitir consumo web-only o
native-only).

---

## 3. Setup obligatorio del tema

Envuelve la app (o el layout raíz de Expo Router) con `UniThemeProvider`.

```tsx
import { UniThemeProvider } from "uniroomie-design-system/native";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <UniThemeProvider defaultMode="light">{children}</UniThemeProvider>;
}
```

### API del tema

```ts
const { mode, theme, isDark, setMode, toggleMode } = useUniTheme();
const theme = useUniTokens(); // atajo: solo tokens
```

| Hook / prop | Tipo |
| --- | --- |
| `UniThemeProvider.children` | `ReactNode` |
| `UniThemeProvider.mode` | `"light" \| "dark"` (controlado) |
| `UniThemeProvider.defaultMode` | `"light" \| "dark"` = `"light"` |
| `UniThemeProvider.onModeChange` | `(mode: ThemeMode) => void` |
| `useUniTheme()` | `{ mode, theme, isDark, setMode, toggleMode }` |

> `useUniTheme` degrada al tema `light` si se usa sin provider (no lanza).

`theme` es un objeto `UniTheme` con: `colors`, `spacing`, `radius`,
`controlHeight`, `iconSize`, `borderWidth`, `fonts`, `fontWeight`, `fontSize`,
`lineHeight`, `textStyles`, `shadows`, `isDark`.

---

## 4. Tokens oficiales

### 4.1 Paleta de marca (`brandColors` / `palette`)

| Token | Hex | Uso permitido |
| --- | --- | --- |
| `primary` | `#FC5D1F` | CTA principal, logotipo, pins de mapa, badges críticos, tab activo. |
| `secondaryDark` | `#1A2530` | Texto principal light, headers, **fondo base dark**. |
| `accentSoft` | `#F5D0B5` | Fondos de íconos, botón secundario, resaltado suave. |
| `bgLight` | `#F5EFEB` | Fondo de pantallas light. |
| `surfaceLight` | `#FFFFFF` | Tarjetas / inputs / modales light. |
| `surfaceDark` | `#233140` | Superficies elevadas dark. |
| `surfaceDarkElevated` | `#2C3D4F` | Modales / bottom sheets dark. |
| `darkTextPrimary` | `#F5EFEB` | Texto principal dark. |
| `darkTextSecondary` | `#B8C2CC` | Texto secundario dark. |

**Prohibido `#000000`.** El fondo base dark es siempre `#1A2530`.
Los tokens semánticos ya resuelven todo por modo: usa `theme.colors.*`
(`background`, `surface`, `surfaceElevated`, `textPrimary`, `textSecondary`,
`border`, `primary`, `onPrimary`, `accentSoft`, `error`, `success`, …).

### 4.2 Tipografía (Poppins, fallback Roboto)

| Peso | Token | Uso |
| --- | --- | --- |
| 700 | `fonts.bold` | logotipo, H1 |
| 600 | `fonts.semiBold` | subtítulos, botones, precios, títulos de propiedades |
| 500 | `fonts.medium` | menús, navegación, búsqueda, chips/filtros |
| 400 | `fonts.regular` | descripciones, placeholders, legales |

`fontSize` / `lineHeight`: `caption(12)`, `small(13)`, `body(14)`,
`bodyLarge(16)`, `subtitle(18)`, `title(20)`, `h3(24)`, `h2(28)`, `h1(32)`,
`display(40)`. Presets listos en `textStyles.*`.

### 4.3 Espaciado, radio, controles

```ts
spacing: { none:0, xxs:2, xs:4, sm:8, md:12, lg:16, xl:20, xxl:24, xxxl:32, huge:40, giant:48, massive:64 }
radius:  { none:0, xs:4, sm:8, md:12, lg:16, xl:20, xxl:24, pill:999, circle:9999 }
controlHeight: { small:36, medium:46, large:54, iconCircle:44, fab:56 }
iconSize:  { xs:14, sm:18, md:22, lg:26, xl:32 }
LOGO_MIN_WIDTH = 40
```

Exportados también: `lightTheme`, `darkTheme`, `themes`, `getTheme(mode)`,
`uniroomieTokens` (alias deprecado de `lightTheme`), y los tipos `UniTheme`,
`UniThemeColors`, `UniShadow`, `UniShadows`, `ThemeMode`.

---

## 5. Inventario exacto de exports (`/native`)

### 5.1 Tema y marca

| Export | Tipo | Props / Retorno |
| --- | --- | --- |
| `UniThemeProvider` | componente | ver §3 |
| `useUniTheme` | hook | `{ mode, theme, isDark, setMode, toggleMode }` |
| `useUniTokens` | hook | `theme: UniTheme` |
| `ThemeToggleButton` | componente | `size?: number`, `showLabel?: boolean`, `style?` — `accessibilityRole="switch"` |
| `UniRoomieLogo` | componente | `variant?: "icon" \| "horizontal" \| "slogan"`, `size?: number` (mín. 40), `color?`, `accentColor?`, `textColor?`, `sloganColor?`, `showSlogan?: boolean`, `slogan?`, `style?`, `accessibilityLabel?` |
| `Icon` | componente | `name: UniIconName`, `size?: number`, `color?: string` |

> `UniRoomieLogo` nunca renderiza el slogan sin la mariposa. Slogan por
> defecto: `"Sin preocuparse de donde vivir"`. Área de respeto ≈ ancho de la
> puerta interna de la casa (`markSize * 0.16`).

### 5.2 Primitivos de interacción

**`AnimatedPressable`**
```ts
interface AnimatedPressableProps extends Omit<PressableProps, "style" | "children"> {
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  children?: ReactNode;
  pressScale?: number; // 0.97
}
```

**`Button`** (`variant`: `primary | secondary | outline | ghost | destructive | iconCircle | fab`; `size`: `small | medium | large`)
```ts
interface ButtonProps extends Omit<PressableProps, "style" | "children"> {
  label?: string;
  children?: ReactNode;
  variant?: ButtonVariant;   // "primary"
  size?: ButtonSize;         // "medium"
  loading?: boolean;
  icon?: UniIconName;
  iconRight?: UniIconName;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
}
```

**`Input`** (`variant`: `text | email | password | search | currency | multiline`)
```ts
interface InputProps extends Omit<TextInputProps, "style"> {
  label?: string;
  error?: string;
  helperText?: string;
  success?: boolean;
  variant?: InputVariant;     // "text"
  leftIcon?: UniIconName;
  rightIcon?: UniIconName;
  onRightIconPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  fieldStyle?: StyleProp<ViewStyle>;
}
```
- `email`: `keyboardType="email-address"`, sin autocapitalizar.
- `password`: `secureTextEntry` + toggle de ojo automático.
- `search`: lupa a la izquierda.
- `currency`: prefijo `$` + teclado decimal.
- `multiline`: altura mínima y alineación superior.

**`OtpInput`**
```ts
interface OtpInputProps {
  length?: number;        // 6
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  secure?: boolean;
  cellSize?: number;      // 52
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}
```

**`Checkbox`**
```ts
interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  error?: string;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
}
```

**`RadioButton`**
```ts
interface RadioButtonProps {
  checked?: boolean;
  defaultChecked?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onPress?: () => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
}
```
> Para un grupo, renderiza varios `RadioButton` con el mismo `value` controlado
> por el padre (`checked={role === "estudiante"}`).

**`Toggle`**
```ts
interface ToggleProps {
  value?: boolean;        // preferido
  checked?: boolean;      // alias
  defaultChecked?: boolean;
  onChange?: (value: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  accessibilityLabel?: string;
}
```

**`Dropdown`** (select con modal/picker)
```ts
interface DropdownOption { label: string; value: string; description?: string; disabled?: boolean }

interface DropdownProps {
  label?: string;
  options: DropdownOption[];
  placeholder?: string;      // "Seleccionar opción"
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, option: DropdownOption | undefined) => void;
  disabled?: boolean;
  error?: string;
  helperText?: string;
  modalTitle?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}
```

### 5.3 Contenedores

**`Card`** (`variant`: `default | outlined | elevated`)
```ts
interface CardProps {
  title?: string;
  description?: string;
  children?: ReactNode;
  headerRight?: ReactNode;
  variant?: CardVariant;
  padding?: number;
  onPress?: PressableProps["onPress"];
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}
```

**`SelectableCard`**
```ts
interface SelectableCardProps {
  title?: string;
  description?: string;
  icon?: UniIconName;
  selected?: boolean;    // borde activo #FC5D1F
  onPress?: () => void;
  disabled?: boolean;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}
```

### 5.4 Dominio y navegación

**`Chip` / `FilterChip` / `ChipGroup`**
```ts
interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: UniIconName;
  disabled?: boolean;
  size?: "small" | "medium";
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

interface FilterChipProps extends Omit<ChipProps, "label" | "icon"> {
  label?: string;          // "Filtros"
  icon?: UniIconName;      // "options-outline"
  count?: number;
}

interface ChipOption { label: string; value: string; icon?: UniIconName; disabled?: boolean }

interface ChipGroupProps {
  options: ChipOption[];
  values: string[];
  onChange?: (values: string[]) => void;
  multiple?: boolean;      // true
  size?: "small" | "medium";
  gap?: number;
  style?: StyleProp<ViewStyle>;
}
```

**`Badge`** (`variant`: `primary | secondary | success | warning | error | info | neutral`)
```ts
interface BadgeProps {
  label?: string;
  count?: number;          // si se define, renderiza contador (máx. `max`)
  max?: number;            // 99
  variant?: BadgeVariant;  // "primary"
  size?: "small" | "medium";
  dot?: boolean;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}
```

**`SectionHeader`**
```ts
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  uppercase?: boolean;
  action?: ReactNode;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
}
```

**`RatingStars`**
```ts
interface RatingStarsProps {
  value: number;           // soporta medias, ej. 4.5
  max?: number;            // 5
  size?: number;
  interactive?: boolean;
  onChange?: (value: number) => void;
  showValue?: boolean;
  reviewCount?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}
```

**`InmuebleCard`** (+ helper `formatPrice(value, symbol = "$") => "$ X,XXX.XX"`)
```ts
interface InmuebleCardProps {
  image?: ImageSourcePropType;
  imageUri?: string;
  title: string;
  location?: string;
  price: number;
  currencySymbol?: string;   // "$"
  statusLabel?: string;      // "Activa" / "Pendiente"
  statusVariant?: BadgeVariant;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onPress?: () => void;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;             // m²
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}
```

**`MapPricePin`**
```ts
interface MapPricePinProps {
  price: number | string;
  currencySymbol?: string;          // "$"
  variant?: "primary" | "dark";     // primary = naranja, dark = navy + borde naranja
  selected?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}
```

**`BottomNavBar` / `TabButton`**
```ts
interface BottomNavTab {
  key: string;
  label: string;
  icon: UniIconName;
  activeIcon?: UniIconName;
  badgeCount?: number;
  badgeDot?: boolean;
}

interface TabButtonProps { tab: BottomNavTab; active?: boolean; onPress?: () => void }

interface BottomNavBarProps {
  tabs: BottomNavTab[];
  activeTab: string;
  onChange?: (key: string) => void;
  safeAreaBottom?: number;
  style?: StyleProp<ViewStyle>;
}
```

**`Navbar`** (top app bar)
```ts
interface NavbarProps {
  title?: string;
  subtitle?: string;
  leftIcon?: UniIconName;
  onLeftPress?: () => void;
  rightIcon?: UniIconName;
  onRightPress?: () => void;
  left?: ReactNode;
  right?: ReactNode;
  centerTitle?: boolean;
  variant?: "surface" | "transparent" | "primary";
  style?: StyleProp<ViewStyle>;
}
```

### 5.5 Modales y estados

**`ConfirmModal`**
```ts
interface ConfirmModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  onCancel?: () => void;
  title: string;
  description?: string;
  icon?: UniIconName;          // "alert-circle-outline"
  confirmLabel?: string;       // "Confirmar"
  cancelLabel?: string;        // "Cancelar"
  loading?: boolean;
  destructive?: boolean;
  showCancel?: boolean;        // true
  dismissable?: boolean;       // true
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
}
```

**`BottomSheetModal`**
```ts
interface BottomSheetModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children?: ReactNode;
  actions?: ReactNode;
  dismissable?: boolean;       // true
  showCloseButton?: boolean;   // true
  scrollable?: boolean;        // true
  loading?: boolean;           // spinner + bloquea cierre
  safeAreaBottom?: number;
  style?: StyleProp<ViewStyle>;
}
```

**`EmptyState`**
```ts
interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: UniIconName;          // "file-tray-outline"
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
}
```

**`LoadingOverlay`**
```ts
interface LoadingOverlayProps {
  visible: boolean;
  message?: string;            // "Cargando..."
  dimBackdrop?: boolean;       // true
  style?: StyleProp<ViewStyle>;
}
```

**`AvatarRow`**
```ts
interface AvatarRowProps {
  name: string;
  subtitle?: string;
  avatarUri?: string;
  size?: number;               // 48
  verified?: boolean;
  online?: boolean;
  onPress?: () => void;
  right?: ReactNode;
  showChevron?: boolean;
  style?: StyleProp<ViewStyle>;
}
```

**`TimelineStep`** (`status`: `completed | active | pending | error`)
```ts
interface TimelineStepProps {
  title: string;
  description?: string;
  time?: string;
  status?: TimelineStepStatus; // "pending"
  isLast?: boolean;
  icon?: UniIconName;
  style?: StyleProp<ViewStyle>;
}
```

### 5.6 Iconos

Todos los `icon` / `iconRight` / `activeIcon` aceptan cualquier nombre de
**Ionicons** (`UniIconName`). Ejemplos usados por la librería:
`search`, `eye-outline`, `eye-off-outline`, `chevron-down`, `chevron-forward`,
`chevron-back`, `checkmark`, `checkmark-circle`, `close`, `heart`,
`heart-outline`, `home-outline`, `location-outline`, `bed-outline`,
`water-outline`, `resize-outline`, `options-outline`, `star`, `star-half`,
`star-outline`, `sunny`, `moon`, `alert`, `alert-circle-outline`,
`file-tray-outline`.

---

## 6. Ejemplos de uso

### 6.1 Login con Input + Button

```tsx
import { useState } from "react";
import { View } from "react-native";
import { Button, Input, useUniTheme } from "uniroomie-design-system/native";

export function LoginScreen() {
  const { theme } = useUniTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.xl, gap: theme.spacing.lg }}>
      <Input label="Correo institucional" variant="email" value={email} onChangeText={setEmail} placeholder="tu@universidad.edu" />
      <Input label="Contraseña" variant="password" value={password} onChangeText={setPassword} />
      <Button label="Iniciar sesión" fullWidth loading={loading} onPress={() => setLoading(true)} />
    </View>
  );
}
```

### 6.2 Verificación OTP

```tsx
import { useState } from "react";
import { OtpInput, Button } from "uniroomie-design-system/native";

const [code, setCode] = useState("");
<OtpInput
  length={6}
  value={code}
  onChange={setCode}
  onComplete={(full) => verifyCode(full)}
/>
<Button label="Verificar" fullWidth disabled={code.length < 6} onPress={() => verifyCode(code)} />
```

### 6.3 Selección de rol

```tsx
import { SelectableCard } from "uniroomie-design-system/native";

const [role, setRole] = useState<"estudiante" | "arrendador">("estudiante");
<SelectableCard title="Estudiante" description="Busco dónde vivir" icon="school-outline" selected={role === "estudiante"} onPress={() => setRole("estudiante")} />
<SelectableCard title="Arrendador" description="Quiero publicar mi inmueble" icon="key-outline" selected={role === "arrendador"} onPress={() => setRole("arrendador")} />
```

### 6.4 Chips de filtros y servicios

```tsx
import { ChipGroup, FilterChip, Badge } from "uniroomie-design-system/native";

const [services, setServices] = useState<string[]>(["wifi"]);
<FilterChip count={2} onPress={openFilters} />
<ChipGroup
  values={services}
  onChange={setServices}
  options={[
    { label: "Wi-Fi", value: "wifi", icon: "wifi-outline" },
    { label: "Luz", value: "luz", icon: "bulb-outline" },
    { label: "Agua", value: "agua", icon: "water-outline" },
  ]}
/>
<Badge label="Activa" variant="success" />
<Badge count={3} variant="primary" />
```

### 6.5 Listado de inmuebles + rating

```tsx
import { InmuebleCard, RatingStars, SectionHeader } from "uniroomie-design-system/native";

<SectionHeader title="Cerca de tu universidad" subtitle="12 resultados" action={<Badge label="Nuevo" />} />
<InmuebleCard
  imageUri="https://..."
  title="Habitación cerca de la universidad"
  location="Av. Universidad 123"
  price={1250.5}
  statusLabel="Activa"
  statusVariant="success"
  isFavorite={fav}
  onToggleFavorite={() => setFav(!fav)}
  onPress={openDetail}
  bedrooms={1}
  bathrooms={1}
  area={22}
/>
<RatingStars value={4.5} reviewCount={128} showValue />
```

### 6.6 Mapa + BottomNavBar

```tsx
import { MapPricePin, BottomNavBar, type BottomNavTab } from "uniroomie-design-system/native";

const tabs: BottomNavTab[] = [
  { key: "inicio", label: "Inicio", icon: "home-outline", activeIcon: "home" },
  { key: "mapa", label: "Mapa", icon: "map-outline", activeIcon: "map" },
  { key: "notificaciones", label: "Notificaciones", icon: "notifications-outline", badgeDot: true },
  { key: "perfil", label: "Perfil", icon: "person-outline", activeIcon: "person" },
];

<MapPricePin price={1200} selected onPress={selectPin} />
<MapPricePin price={980} variant="dark" onPress={selectPin} />

<BottomNavBar tabs={tabs} activeTab={tab} onChange={setTab} safeAreaBottom={insets.bottom} />
```

### 6.7 Modales

```tsx
import { ConfirmModal, BottomSheetModal, Button } from "uniroomie-design-system/native";

<ConfirmModal
  visible={showDelete}
  onClose={() => setShowDelete(false)}
  onConfirm={deleteProperty}
  title="¿Eliminar publicación?"
  description="Esta acción no se puede deshacer."
  confirmLabel="Eliminar"
  destructive
  loading={deleting}
/>

<BottomSheetModal visible={showFilters} onClose={closeFilters} title="Filtros" actions={<Button label="Aplicar" fullWidth onPress={apply} />}>
  {/* contenido de filtros */}
</BottomSheetModal>
```

### 6.8 Estados vacíos / carga

```tsx
import { EmptyState, LoadingOverlay } from "uniroomie-design-system/native";

<EmptyState
  icon="heart-outline"
  title="Aún no tienes favoritos"
  description="Guarda inmuebles y compáralos después."
  actionLabel="Explorar"
  onAction={goExplore}
/>

<LoadingOverlay visible={isLoading} message="Cargando inmuebles..." />
```

### 6.9 Perfil / timeline de contrato

```tsx
import { AvatarRow, TimelineStep } from "uniroomie-design-system/native";

<AvatarRow name="María Fernanda López" subtitle="Arrendadora · Verificada" avatarUri="https://..." verified online onPress={openHost} />

<TimelineStep title="Solicitud enviada" time="10:30" status="completed" />
<TimelineStep title="Revisión del arrendador" time="11:00" status="active" />
<TimelineStep title="Firma de contrato" status="pending" />
<TimelineStep title="Entrega de llaves" status="pending" isLast />
```

### 6.10 Logo + ThemeToggle

```tsx
import { UniRoomieLogo, ThemeToggleButton } from "uniroomie-design-system/native";

<UniRoomieLogo variant="slogan" size={48} />

<ThemeToggleButton size={30} showLabel />
```

---

## 7. Reglas y consideraciones

1. **No** importar la raíz del paquete en la app móvil si se usa resolución
   estricta de `exports`; usar `"uniroomie-design-system/native"`.
2. **No** usar `#000000` en pantallas; el fondo dark ya es `#1A2530` vía
   `theme.colors.background`.
3. Las tarjetas/inputs/modales en light usan `#FFFFFF`
   (`theme.colors.surface`), no el fondo beige.
4. Los precios usan `fonts.semiBold` (`theme.fonts.semiBold`) y el formato
   `$ X,XXX.XX` (`formatPrice`). En pins de mapa el precio es compacto
   (`$1,200`).
5. `theme.fonts.*` son identificadores de Expo Google Fonts
   (`Poppins_400Regular`…). Si no cargas la fuente, RN hará fallback al
   sistema; para Roboto explícito usa `fontFamilyName`/`fonts.fallback`.
6. Todos los botones/pressables exponen `accessibilityRole` y
   `accessibilityState`; `ThemeToggleButton` y `Toggle` usan
   `accessibilityRole="switch"`.
7. `BottomNavBar` no aplica safe-area por sí sola: pasa
   `safeAreaBottom={insets.bottom}` (o deja que el contenedor lo haga).
8. `InmuebleCard` acepta `image` (`require(...)`) o `imageUri` (string).
9. Los modales usan el `Modal` nativo + backdrop; no requieren librerías
   externas.
10. Los íconos provienen de `@expo/vector-icons` (Ionicons). Es peer
    dependency: la app debe tenerla instalada.

---

## 8. Versión y compatibilidad

- Versión publicada: `0.2.0`.
- Web: API de los 8 componentes DOM originales intacta + tokens/tema nuevos.
- Native: 26 componentes + provider + tokens, TypeScript estricto.
- Build verificada: `npm run build` (web + declarations + native) y
  `npm run typecheck` sin errores.
