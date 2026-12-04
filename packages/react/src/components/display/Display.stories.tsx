import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { Tag } from "./Tag";
import { Stack } from "../layout/Stack";

const meta: Meta = {
  title: "Display",
};
export default meta;

export const CardVariants: StoryObj = {
  render: () => (
    <Stack direction="row" gap={6}>
      <Card variant="line" caption="01 — Exhibition" title="線の記憶" footer={<span>2026.12.04</span>}>
        museum wall-label 風のカード。
      </Card>
      <Card variant="frame" title="Frame variant">
        1px black frame.
      </Card>
      <Card variant="rule" title="Rule variant">
        top rule only.
      </Card>
    </Stack>
  ),
};

export const BadgeTones: StoryObj = {
  render: () => (
    <Stack direction="row" gap={3}>
      <Badge>Default</Badge>
      <Badge tone="muted">Muted</Badge>
      <Badge tone="success">Success</Badge>
      <Badge tone="warning">Warning</Badge>
      <Badge tone="danger">Danger</Badge>
      <Badge tone="info">Info</Badge>
      <Badge solid>New</Badge>
    </Stack>
  ),
};

export const Tags: StoryObj = {
  render: () => (
    <Stack direction="row" gap={3}>
      <Tag>Keyword</Tag>
      <Tag selected>Selected</Tag>
      <Tag onRemove={() => {}}>Removable</Tag>
      <Tag size="sm">Small</Tag>
    </Stack>
  ),
};
