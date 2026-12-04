import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import { Select } from "./Select";
import { Checkbox } from "./Checkbox";
import { Radio, RadioGroup } from "./Radio";
import { Switch } from "./Switch";

const meta: Meta = {
  title: "Forms",
};
export default meta;

export const InputPlayground: StoryObj<typeof Input> = {
  name: "Input",
  render: (args) => <Input {...args} style={{ maxWidth: 320 }} />,
  args: {
    label: "氏名",
    placeholder: "山田 太郎",
    help: "",
    error: "",
    size: "md",
    isRequired: false,
    isDisabled: false,
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    help: { control: "text" },
    error: { control: "text" },
    size: { control: "select", options: ["sm", "md", "lg"] },
    isRequired: { control: "boolean" },
    isDisabled: { control: "boolean" },
  },
};

export const TextareaPlayground: StoryObj<typeof Textarea> = {
  name: "Textarea",
  render: (args) => <Textarea {...args} style={{ maxWidth: 320 }} />,
  args: {
    label: "メッセージ",
    placeholder: "",
    help: "任意項目です。",
    error: "",
    rows: 5,
    isRequired: false,
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    help: { control: "text" },
    error: { control: "text" },
    rows: { control: "number" },
    isRequired: { control: "boolean" },
  },
};

export const SelectPlayground: StoryObj<typeof Select> = {
  name: "Select",
  render: (args) => <Select {...args} style={{ maxWidth: 320 }} />,
  args: {
    label: "都道府県",
    placeholder: "選択してください",
    options: ["東京都", "大阪府", "京都府"],
    help: "",
    error: "",
    size: "md",
    isDisabled: false,
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    help: { control: "text" },
    error: { control: "text" },
    size: { control: "select", options: ["sm", "md", "lg"] },
    isDisabled: { control: "boolean" },
  },
};

export const CheckboxPlayground: StoryObj<typeof Checkbox> = {
  name: "Checkbox",
  render: (args) => <Checkbox {...args} />,
  args: {
    label: "利用規約に同意する",
    description: "",
    isIndeterminate: false,
    isDisabled: false,
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    isIndeterminate: { control: "boolean" },
    isDisabled: { control: "boolean" },
  },
};

export const RadioGroupExample: StoryObj = {
  render: () => (
    <RadioGroup legend="配送方法" defaultValue="standard">
      <Radio value="standard" label="通常配送" />
      <Radio value="express" label="お急ぎ便" />
    </RadioGroup>
  ),
};

export const SwitchPlayground: StoryObj<typeof Switch> = {
  name: "Switch",
  render: (args) => <Switch {...args} />,
  args: {
    label: "通知を受け取る",
    description: "",
    isDisabled: false,
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    isDisabled: { control: "boolean" },
  },
};
