import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";
import { IconButton } from "./IconButton";
import { Icon } from "../display/Icon";

const meta: Meta = {
  title: "Buttons",
};
export default meta;

export const ButtonPlayground: StoryObj<typeof Button> = {
  name: "Button",
  render: (args) => <Button {...args} />,
  args: {
    children: "保存",
    variant: "primary",
    size: "md",
    tone: "default",
    block: false,
    isDisabled: false,
  },
  argTypes: {
    children: { control: "text" },
    variant: { control: "select", options: ["primary", "secondary", "ghost"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    tone: { control: "select", options: ["default", "danger"] },
    block: { control: "boolean" },
    isDisabled: { control: "boolean" },
  },
};

export const WithIcons: StoryObj = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Button iconEnd={<Icon name="arrow-right" size={16} />}>Explore</Button>
      <IconButton label="閉じる">
        <Icon name="x" size={16} />
      </IconButton>
    </div>
  ),
};

export const IconButtonPlayground: StoryObj<typeof IconButton> = {
  name: "IconButton",
  render: (args) => (
    <IconButton {...args}>
      <Icon name="x" size={16} />
    </IconButton>
  ),
  args: {
    label: "閉じる",
    variant: "secondary",
    size: "md",
    isDisabled: false,
  },
  argTypes: {
    label: { control: "text" },
    variant: { control: "select", options: ["primary", "secondary", "ghost"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    isDisabled: { control: "boolean" },
  },
};
