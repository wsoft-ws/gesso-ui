import { Tab, TabList, TabPanel, Tabs as AriaTabs } from "react-aria-components";
import type { Key, ReactNode } from "react";

export interface TabItem {
  value: string;
  label: ReactNode;
  content?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  children?: ReactNode;
  className?: string;
}

/** Text tabs over a hairline; selected tab carries a 2px underline. */
export function Tabs({ items = [], value, defaultValue, onChange, children, className }: TabsProps) {
  const onSelectionChange = (key: Key) => onChange?.(String(key));
  return (
    <AriaTabs
      selectedKey={value}
      defaultSelectedKey={defaultValue ?? items[0]?.value}
      onSelectionChange={onSelectionChange}
      className={className}
    >
      <TabList items={items} className="v-tabs">
        {(item) => (
          <Tab id={item.value} isDisabled={item.disabled} className="v-tab">
            {item.label}
          </Tab>
        )}
      </TabList>
      {items.map((item) => (
        <TabPanel key={item.value} id={item.value} className="v-tabs__panel">
          {item.content ?? children}
        </TabPanel>
      ))}
    </AriaTabs>
  );
}
