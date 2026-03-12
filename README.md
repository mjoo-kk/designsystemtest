# designsystemtest

Figma Dev Mode MCP에서 추출한 토큰(`theme.css`, `theme.js`)을 기반으로 React + Tailwind 컴포넌트를 구성했습니다.

## Tokens

- **CSS 변수**: `theme.css`
- **Tailwind 연결**: `theme.js`, `tailwind.config.js`

> 색상은 **헥스 리터럴 없이** `rgb(var(--token) / <alpha-value>)` 형태로만 사용합니다.

## Components

- `components/Button.tsx`
- `components/IconButton.tsx`
- `components/ButtonGroup.tsx`
- `components/InputField.tsx`
- `components/Header.tsx`
- `components/Footer.tsx`

## Usage 예시

```tsx
import { Button } from "./components/Button";
import { IconButton } from "./components/IconButton";
import { ButtonGroup } from "./components/ButtonGroup";
import { InputField } from "./components/InputField";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M10 15.27 16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
    </svg>
  );
}

export function Example() {
  return (
    <div className="p-800 bg-sds-background-default-default text-sds-text-default-default space-y-400">
      <Header
        logo={<div className="text-sds-body font-semibold">Logo</div>}
        navItems={[
          { key: "products", label: "Products", state: "active" },
          { key: "solutions", label: "Solutions" },
        ]}
        rightSlot={
          <ButtonGroup align="end">
            <Button variant="neutral" label="Sign in" />
            <Button variant="primary" label="Register" />
          </ButtonGroup>
        }
      />

      <ButtonGroup align="start">
        <Button label="Primary" icon={<StarIcon />} />
        <Button variant="neutral" label="Neutral" />
        <Button variant="subtle" label="Subtle" icon={<StarIcon />} iconPosition="end" />
        <Button variant="danger" label="Danger" />
        <Button variant="primary" label="Disabled" disabled />
      </ButtonGroup>

      <ButtonGroup align="start">
        <IconButton aria-label="Star" icon={<StarIcon />} />
        <IconButton aria-label="Star" icon={<StarIcon />} variant="danger" />
        <IconButton aria-label="Star" icon={<StarIcon />} disabled />
      </ButtonGroup>

      <InputField label="Label" placeholder="Value" />
      <InputField label="Label" placeholder="Value" state="error" error="Error" />

      <Footer
        logo={<div className="text-sds-body font-semibold">Logo</div>}
        socialSlot={
          <>
            <IconButton aria-label="X" size="sm" icon={<StarIcon />} variant="subtle" />
            <IconButton aria-label="Instagram" size="sm" icon={<StarIcon />} variant="subtle" />
          </>
        }
        columns={[
          {
            key: "use",
            title: "Use cases",
            links: [
              { key: "ui", label: "UI design" },
              { key: "ux", label: "UX design" },
            ],
          },
        ]}
      />
    </div>
  );
}
```

