import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { Tag } from "./Tag";

const meta: Meta = {
  title: "Display",
};
export default meta;

export const CardPlayground: StoryObj<typeof Card> = {
  name: "Card",
  render: (args) => <Card {...args} />,
  args: {
    variant: "line",
    caption: "01 — Exhibition",
    title: "線の記憶",
    children: "museum wall-label 風のカード。",
  },
  argTypes: {
    variant: { control: "select", options: ["line", "frame", "rule"] },
    caption: { control: "text" },
    title: { control: "text" },
    children: { control: "text" },
  },
};

export const BadgePlayground: StoryObj<typeof Badge> = {
  name: "Badge",
  render: (args) => <Badge {...args} />,
  args: {
    children: "New",
    tone: "default",
    solid: false,
  },
  argTypes: {
    children: { control: "text" },
    tone: { control: "select", options: ["default", "muted", "success", "warning", "danger", "info"] },
    solid: { control: "boolean" },
  },
};

export const TagPlayground: StoryObj<typeof Tag> = {
  name: "Tag",
  render: (args) => <Tag {...args} />,
  args: {
    children: "Keyword",
    size: "md",
    disabled: false,
  },
  argTypes: {
    children: { control: "text" },
    size: { control: "select", options: ["sm", "md"] },
    disabled: { control: "boolean" },
  },
};
