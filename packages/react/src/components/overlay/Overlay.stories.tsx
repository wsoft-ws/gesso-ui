import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Dialog } from "./Dialog";
import { Tooltip } from "./Tooltip";
import { Toast, ToastRegion } from "./Toast";
import { Button } from "../buttons/Button";
import { Stack } from "../layout/Stack";

const meta: Meta = {
  title: "Overlay",
};
export default meta;

function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>ダイアログを開く</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="削除の確認"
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
        この操作は元に戻せません。
      </Dialog>
    </>
  );
}

export const DialogExample: StoryObj = { render: () => <DialogDemo /> };

export const TooltipExample: StoryObj = {
  render: () => (
    <Tooltip content="保存する">
      <Button variant="secondary">Hover me</Button>
    </Tooltip>
  ),
};

export const ToastExamples: StoryObj = {
  render: () => (
    <ToastRegion>
      <Toast title="保存しました" onClose={() => {}} />
      <Toast tone="danger" title="エラーが発生しました">
        入力内容を確認してください。
      </Toast>
    </ToastRegion>
  ),
};
