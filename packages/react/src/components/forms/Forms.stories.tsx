import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import { Select } from "./Select";
import { Checkbox } from "./Checkbox";
import { Radio, RadioGroup } from "./Radio";
import { Switch } from "./Switch";
import { Stack } from "../layout/Stack";

const meta: Meta = {
  title: "Forms",
};
export default meta;

export const TextFields: StoryObj = {
  render: () => (
    <Stack gap={5} style={{ maxWidth: 360 }}>
      <Input label="氏名" placeholder="山田 太郎" required />
      <Input label="メールアドレス" error="姓と名を入力してください" />
      <Textarea label="メッセージ" help="任意項目です。" />
      <Select label="都道府県" placeholder="選択してください" options={["東京都", "大阪府", "京都府"]} />
    </Stack>
  ),
};

export const Choices: StoryObj = {
  render: () => (
    <Stack gap={5}>
      <Checkbox label="利用規約に同意する" />
      <Checkbox label="indeterminate" indeterminate />
      <RadioGroup legend="配送方法">
        <Radio name="shipping" label="通常配送" defaultChecked />
        <Radio name="shipping" label="お急ぎ便" />
      </RadioGroup>
      <Switch label="通知を受け取る" />
      <Checkbox label="disabled" disabled />
    </Stack>
  ),
};
