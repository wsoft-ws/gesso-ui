import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Navigation/Tabs",
  component: Tabs,
};
export default meta;

export const Default: StoryObj<typeof Tabs> = {
  args: {
    items: [
      { value: "overview", label: "Overview", content: "概要パネル。" },
      { value: "details", label: "Details", content: "詳細パネル。" },
      { value: "disabled", label: "Disabled", disabled: true },
    ],
  },
};
