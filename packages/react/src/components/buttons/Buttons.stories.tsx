import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";
import { IconButton } from "./IconButton";
import { Icon } from "../display/Icon";
import { Stack } from "../layout/Stack";

const meta: Meta = {
  title: "Buttons",
};
export default meta;

export const Variants: StoryObj = {
  render: () => (
    <Stack direction="row" gap={4}>
      <Button variant="primary">保存</Button>
      <Button variant="secondary">キャンセル</Button>
      <Button variant="ghost">詳しく見る</Button>
      <Button variant="primary" tone="danger">
        削除
      </Button>
    </Stack>
  ),
};

export const Sizes: StoryObj = {
  render: () => (
    <Stack direction="row" gap={4} align="center">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </Stack>
  ),
};

export const WithIcons: StoryObj = {
  render: () => (
    <Stack direction="row" gap={4} align="center">
      <Button iconEnd={<Icon name="arrow-right" size={16} />}>Explore</Button>
      <IconButton label="閉じる">
        <Icon name="x" size={16} />
      </IconButton>
    </Stack>
  ),
};

export const Disabled: StoryObj = {
  render: () => <Button disabled>保存</Button>,
};
