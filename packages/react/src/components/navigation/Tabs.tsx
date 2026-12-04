import { useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";

export interface TabItem {
  value: string;
  label: ReactNode;
  content?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  children?: ReactNode;
}

/** Text tabs over a hairline; selected tab carries a 2px underline. */
export function Tabs({ items = [], value, defaultValue, onChange, children, className, ...rest }: TabsProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  const select = (next: string) => {
    setInner(next);
    onChange?.(next);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const enabled = items.filter((item) => !item.disabled);
    const index = enabled.findIndex((item) => item.value === current);
    if (event.key === "ArrowRight") select(enabled[(index + 1) % enabled.length].value);
    if (event.key === "ArrowLeft") select(enabled[(index - 1 + enabled.length) % enabled.length].value);
  };
  const active = items.find((item) => item.value === current);
  return (
    <div className={className} {...rest}>
      <div role="tablist" className="g-tabs" onKeyDown={onKeyDown}>
        {items.map((item) => (
          <button
            key={item.value}
            role="tab"
            type="button"
            className="g-tab"
            aria-selected={item.value === current}
            tabIndex={item.value === current ? 0 : -1}
            disabled={item.disabled}
            onClick={() => select(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {active?.content || children ? <div role="tabpanel" className="g-tabs__panel">{active?.content || children}</div> : null}
    </div>
  );
}
