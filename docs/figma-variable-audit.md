# Figma Variable Audit

Source: https://www.figma.com/design/V0wgTTLmCaRvaSIWl9bo9J/tokens-ds?node-id=0-1

## Scope

Checked the top-level instances on page `0:1` with Figma MCP `get_variable_defs`.

## Components Checked

| Component | Node | Variable usage found | Notes |
| --- | --- | --- | --- |
| Horizontal card | `8:1013` | Yes | Uses scheme/M3 colors and typography variables. |
| Stacked card | `8:2042` | Yes | Uses scheme/M3 colors, typography variables, and actions. |
| Segmented button | `8:2555` | Yes | Uses secondary container, outline, label typography variables. |
| Button | `8:2575` | Yes | Uses primary/on-primary and label typography variables. |
| Menu | `8:2972` | Yes | Uses surface, outline, corner, and elevation variables. |
| Centered slider | `8:4124` | Yes | Uses corner and color variables. |
| Standard slider | `8:4771` | Yes | Uses corner and color variables. |
| Snackbar | `8:4868` | Yes | Uses inverse surface colors, body typography, and elevation variables. |
| Basic dialog | `8:5169` | Yes | Uses on-surface, on-surface-variant, primary, typography, and container variables. |
| List dialog | `8:8443` | Yes | Uses dialog colors, typography, list/action variables. |
| Search bar | `8:9441` | Yes | Uses on-surface-variant, body typography, and container variables. |
| Search full-screen layout (baseline) | `8:9495` | Yes | Uses search/layout colors and typography variables. |

## Result

All top-level components returned variable bindings through Figma MCP. No component in this page came back with an empty variable set.

## Limitation

The available Figma MCP endpoint reports variable definitions used by a concrete node. It does not expose a raw layer-by-layer fill/stroke table with binding metadata, so this audit can confirm variable usage was found, but it cannot prove that there are zero additional hardcoded fills inside nested layers. For a strict hardcoded-color audit, run a Figma plugin/script against the document API and inspect every `fills`, `strokes`, and `effects` entry for missing `boundVariables`.

## Bridge

Figma variable `color/brand/blue` is represented in code as `--color-brand-blue`. Tailwind keeps a compatibility alias:

```js
theme.extend.colors["brand-primary"] = "var(--color-brand-blue)";
```

That makes `bg-brand-primary` resolve to the renamed Figma brand blue token in code.
