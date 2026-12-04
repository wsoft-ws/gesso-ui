import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Dialog } from "./Dialog";
import { Tooltip } from "./Tooltip";
import { Toast, ToastRegion } from "./Toast";
import { Button } from "../buttons/Button";

const meta: Meta = {
  title: "Overlay",
};
export default meta;

function DialogDemo({ title, body }: { title: string; body: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>ダイアログを開く</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              キャンセル
            </Button>
            <Button tone="danger" onClick={() => setOpen(false)}>
              削除
            </Button>
          </>
        }
      >
        {body}
      </Dialog>
    </>
  );
}

export const DialogPlayground: StoryObj<typeof DialogDemo> = {
  name: "Dialog",
  render: (args) => <DialogDemo {...args} />,
  args: {
    title: "削除の確認",
    body: "この操作は元に戻せません。",
  },
  argTypes: {
    title: { control: "text" },
    body: { control: "text" },
  },
};

export const TooltipPlayground: StoryObj<typeof Tooltip> = {
  name: "Tooltip",
  render: (args) => (
    <Tooltip {...args}>
      <Button variant="secondary">Hover me</Button>
    </Tooltip>
  ),
  args: {
    content: "保存する",
    placement: "top",
    open: false,
  },
  argTypes: {
    content: { control: "text" },
    placement: { control: "select", options: ["top", "bottom"] },
    open: { control: "boolean" },
  },
};

export const ToastPlayground: StoryObj<typeof Toast> = {
  name: "Toast",
  render: (args) => (
    <ToastRegion>
      <Toast {...args} />
    </ToastRegion>
  ),
  args: {
    tone: "default",
    title: "保存しました",
    children: "",
  },
  argTypes: {
    tone: { control: "select", options: ["default", "success", "warning", "danger", "info"] },
    title: { control: "text" },
    children: { control: "text" },
  },
};
