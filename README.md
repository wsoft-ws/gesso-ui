# gesso-ui

UI デザインシステムの pnpm モノレポです。

## パッケージ

- `@gesso-ui/foundation` — 色・スペーシング・角丸・タイポグラフィの生のデザイントークン(TS定数・型)
- `@gesso-ui/theme` — foundation を元にしたセマンティックなテーマ(`lightTheme`)と、CSS変数への変換ユーティリティ
- `@gesso-ui/react` — React コンポーネント(CSS Modules を使用)。現在は `Button` のみ

## セットアップ

```sh
pnpm install
```

## コマンド

```sh
pnpm build            # 全パッケージをビルド
pnpm typecheck         # 全パッケージの型チェック
pnpm storybook         # @gesso-ui/react の Storybook を起動 (http://localhost:6006)
pnpm build-storybook   # Storybook の静的ビルド
```

## 構成

```
packages/
  foundation/   # 色・スペーシング・角丸・タイポグラフィの定数と型
  theme/        # foundation を使ったセマンティックテーマ + CSS変数生成
  react/        # React コンポーネント + CSS Modules + Storybook
    src/components/Button/
```

コンポーネントの CSS は `var(--gesso-color-primary)` のように `@gesso-ui/theme` が
生成する CSS 変数だけを参照します。利用側(や Storybook の `.storybook/preview.tsx`)が
`themeToCssText(lightTheme)` を使って `:root` にテーマの CSS 変数を注入します。
