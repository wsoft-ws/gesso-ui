import type { Meta, StoryObj } from "@storybook/react";
import { Heading } from "./Heading";
import { Text } from "./Text";
import { Prose } from "./Prose";
import { Caption } from "./Caption";
import { Link } from "./Link";
import { Stack } from "../layout/Stack";

const meta: Meta = {
  title: "Typography",
};
export default meta;

export const Headings: StoryObj = {
  render: () => (
    <Stack gap={4}>
      <Heading size="display-xl">線の記憶</Heading>
      <Heading size="display">線の記憶</Heading>
      {[1, 2, 3, 4, 5, 6].map((level) => (
        <Heading key={level} level={level as 1 | 2 | 3 | 4 | 5 | 6}>
          Heading level {level}
        </Heading>
      ))}
    </Stack>
  ),
};

export const TextVariants: StoryObj = {
  render: () => (
    <Stack gap={3}>
      <Text size="lead">この操作は元に戻せません。</Text>
      <Text>本文テキストです。Inter Bold と Noto Sans JP Bold。</Text>
      <Text size="small">小さいテキスト。</Text>
      <Text size="caption">キャプションテキスト。</Text>
      <Text tone="muted">muted トーン。</Text>
      <Text tone="subtle">subtle トーン。</Text>
      <Text tone="danger">danger トーン。</Text>
    </Stack>
  ),
};

export const ProseExample: StoryObj = {
  render: () => (
    <Prose>
      <h2>見出し</h2>
      <p>この操作は元に戻せません。姓と名を入力してください。段落は3〜4文までを目安にします。</p>
      <p>二つ目の段落です。1.5em のギャップで区切られます。</p>
    </Prose>
  ),
};

export const CaptionExample: StoryObj = {
  render: () => (
    <Stack gap={3}>
      <Caption index="01">Exhibition</Caption>
      <Caption rule>Section</Caption>
    </Stack>
  ),
};

export const LinkExample: StoryObj = {
  render: () => (
    <Stack direction="row" gap={6}>
      <Link href="#">詳しく見る</Link>
      <Link href="#" quiet>
        Quiet link
      </Link>
      <Link href="#" disabled>
        Disabled
      </Link>
    </Stack>
  ),
};
