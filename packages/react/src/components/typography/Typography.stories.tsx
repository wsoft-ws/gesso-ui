import type { Meta, StoryObj } from "@storybook/react";
import { Heading } from "./Heading";
import { Text } from "./Text";
import { Prose } from "./Prose";
import { Caption } from "./Caption";
import { Link } from "./Link";

const meta: Meta = {
  title: "Typography",
};
export default meta;

export const HeadingPlayground: StoryObj<typeof Heading> = {
  name: "Heading",
  render: (args) => <Heading {...args} />,
  args: {
    children: "線の記憶",
    level: 2,
  },
  argTypes: {
    children: { control: "text" },
    level: { control: "select", options: [1, 2, 3, 4, 5, 6] },
  },
};

export const TextPlayground: StoryObj<typeof Text> = {
  name: "Text",
  render: (args) => <Text {...args} />,
  args: {
    children: "この操作は元に戻せません。",
    size: "body",
    tone: "default",
    measure: false,
  },
  argTypes: {
    children: { control: "text" },
    size: { control: "select", options: ["lead", "body", "small", "caption"] },
    tone: { control: "select", options: ["default", "muted", "subtle", "danger"] },
    measure: { control: "boolean" },
  },
};

export const ProsePlayground: StoryObj<typeof Prose> = {
  name: "Prose",
  render: () => (
    <Prose>
      <h2>見出し</h2>
      <p>この操作は元に戻せません。姓と名を入力してください。段落は3〜4文までを目安にします。</p>
      <p>二つ目の段落です。1.5em のギャップで区切られます。</p>
    </Prose>
  ),
};

export const CaptionPlayground: StoryObj<typeof Caption> = {
  name: "Caption",
  render: (args) => <Caption {...args} />,
  args: {
    children: "Exhibition",
    index: "01",
    rule: false,
  },
  argTypes: {
    children: { control: "text" },
    index: { control: "text" },
    rule: { control: "boolean" },
  },
};

export const LinkPlayground: StoryObj<typeof Link> = {
  name: "Link",
  render: (args) => <Link {...args} />,
  args: {
    children: "詳しく見る",
    href: "#",
    quiet: false,
    isDisabled: false,
  },
  argTypes: {
    children: { control: "text" },
    quiet: { control: "boolean" },
    isDisabled: { control: "boolean" },
  },
};
