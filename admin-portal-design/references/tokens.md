# Tokens, density and theme

Contents: [Layers](#layers) · [Workstation sizes](#workstation-sizes) · [Colour roles](#colour-roles) · [CSS](#css) · [Ant Design](#ant-design)

## Layers
Three layers, one direction: **primitive** (`blue-600`, `space-2`) → **semantic** (`surface-canvas`, `text-muted`, `status-negative`) → **component** (`button-height`, `table-row-height`). Screens use semantic and component tokens only. A module that needs its own value gets a new semantic token or is wrong; a hard-coded hex in a screen is a finding. Keep the component layer for sizes and exceptions: thousands of component tokens that repeat a semantic value cost more than they give.

## Workstation sizes

| token | workstation | comfortable |
|---|---|---|
| control height | 28 | 32–36 |
| table header / row | 36 / 36 | 44 / 48 |
| form row gap / column gap | 8 / 16 | 16 / 24 |
| panel padding / gap | 12 / 8 | 16–24 / 16 |
| label / table text | 12 | 13–14 |
| value text | 13 | 14 |
| panel title | 14/600 | 16/600 |
| radius control / panel | 4 / 4 | 6 / 8 |
| icon | 16 | 16–20 |

Line height 16 for 12px, 20 for 13–14px. Use a font with full diacritics for the shipped languages and tabular figures. Spacing steps: 4, 8, 12, 16, 24.

## Colour roles

| role | use | light example | contrast |
|---|---|---|---|
| canvas | behind panels | `#e6ebf1` | |
| panel | panels, inputs | `#ffffff` | |
| line / line-strong | dividers / control borders | `#d5dde7` / `#75869c` | strong ≥ 3:1 on panel |
| ink / muted | values / labels, hints | `#1b2738` / `#526176` | ≥ 4.5:1 on panel and canvas |
| shell | top bar | `#0b3a4a` with white text | ≥ 4.5:1 |
| accent | the solid button, selected tab, links | `#0b7285` with white text | ≥ 4.5:1 |
| required tint | optional extra on an empty required field | `#fff6e5` | ink stays ≥ 4.5:1 |
| disabled fill | disabled controls only | `#e6ebf1` | |
| info, positive, caution, negative | status text on its soft tint | | text ≥ 4.5:1 on the tint |

The dark theme, the status pairs, hover and selected rows: [surfaces.md](surfaces.md#values).

One accent. Brand colour goes in the shell and accent, never in status. Check pairs with a contrast tool; do not judge by eye.

## CSS

```css
:root {
  --canvas: #e6ebf1; --panel: #fff; --inset: #e6ebf1; --line: #d5dde7; --line-strong: #75869c;
  --ink: #1b2738; --muted: #526176; --accent: #0b7285;
  --control-h: 28px; --row-h: 36px; --pad: 12px; --gap: 8px; --label-w: 112px;
}
.screen { display: grid; grid-template-rows: auto minmax(0, 1fr); height: 100%; background: var(--canvas); }
.action-bar { display: flex; justify-content: space-between; gap: var(--gap); padding: 8px 12px; background: var(--panel); }
.canvas { display: grid; gap: var(--gap); padding: var(--gap); min-height: 0; }
.panel { min-height: 0; overflow: auto; padding: var(--pad); border: 1px solid var(--line); border-radius: 4px; background: var(--panel); }
.fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 8px 16px; }
.field { display: grid; grid-template-columns: var(--label-w) minmax(0, 1fr); align-items: center; gap: 4px; font-size: 12px; }
.field :is(input:not([type="checkbox"], [type="radio"]), select) { box-sizing: border-box; height: var(--control-h); border: 1px solid var(--line-strong); border-radius: 4px; font-family: inherit; font-size: 13px; }
.field input[readonly] { border-color: transparent; background: none; }                 /* readable, focusable; :read-only would also match disabled */
.field :is(input, select, textarea):disabled { background: var(--inset); color: var(--muted); }
@media (max-width: 767.98px) {
  .field { grid-template-columns: 1fr; }
  .field :is(input:not([type="checkbox"], [type="radio"]), select) { height: 44px; font-size: 16px; }
}
@media (max-height: 599.98px), (max-width: 767.98px) {   /* short or narrow: the canvas scrolls, panels keep their height */
  .canvas { overflow: auto; grid-auto-rows: max-content; }
  .panel { overflow: visible; }
  .panel-table { overflow: auto; max-height: calc(6 * var(--row-h) + 2 * var(--pad)); }
}
```

`minmax(0, 1fr)` and `min-height: 0` let a panel scroll instead of pushing the page.

## Ant Design

Set density once in `ConfigProvider`, not per screen. This theme was rendered with antd 6.7.4 in Chrome: controls 28px, form pitch 36px, table header and rows 36px, disabled fields grey with 5.26:1 text. Measure again on another version.

```tsx
import { ConfigProvider, type ThemeConfig } from "antd";

const workstation: ThemeConfig = {
  token: {
    colorPrimary: "#0b7285", colorText: "#1b2738", colorTextSecondary: "#526176",
    colorTextDisabled: "#526176", colorBgContainerDisabled: "#e6ebf1",
    colorBgLayout: "#e6ebf1", colorBorder: "#75869c", colorBorderSecondary: "#d5dde7",
    controlHeight: 28, fontSize: 13, borderRadius: 4, boxShadowTertiary: "none",
  },
  components: {
    Form: { itemMarginBottom: 8, labelFontSize: 12, labelHeight: 28 },
    // 8 + 19 + 8 + 1px border = 36. Change the font size and the line height together.
    Table: { cellPaddingBlock: 8, cellPaddingInline: 8, cellFontSize: 12, lineHeight: 19 / 12, headerBg: "#e6ebf1", headerSplitColor: "transparent" },
    Layout: { headerHeight: 40, headerBg: "#0b3a4a", bodyBg: "#e6ebf1" },
    Splitter: { splitBarSize: 2, splitTriggerSize: 8 },
  },
};

export const App = () => <ConfigProvider theme={workstation}>{/* shell */}</ConfigProvider>;
```

- Do not also set `componentSize` to `"small"`, `"middle"` or `"medium"`: those sizes read other tokens (`controlHeightSM`, `cellPaddingBlockMD`), so the heights above no longer hold.
- Labels at the start: `<Form labelCol={{ flex: "112px" }} wrapperCol={{ flex: "1" }} labelAlign="left" colon={false}>`.
- `Form.Item label` with `name` links the label; `rules={[{ required: true }]}` draws the asterisk and sets `aria-required` on the control.
- Read-only: `<Input readOnly variant="borderless">`. Required tint: a `className` in your shared field that sets the background while the value is empty; antd has no token for it.
- Icon-only `Button` needs `aria-label`; a `Tooltip` does not name it.
- Give `Table` a `scroll.y`, `fixed` columns and a `rowKey`; use `virtual` for more than a few hundred rows.
- Wrap the action bar, field row, filter panel and empty state in your own components so the rules hold on every screen.
