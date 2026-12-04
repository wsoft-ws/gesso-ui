import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Container } from "./Container";
import { Grid, GridItem } from "./Grid";
import { Stack } from "./Stack";
import { Divider } from "./Divider";

const meta: Meta = {
  title: "Layout",
};
export default meta;

const box: CSSProperties = { border: "1px dashed var(--line-3)", padding: 16 };

export const ContainerSizes: StoryObj = {
  render: () => (
    <Stack gap={6}>
      {(["narrow", "default", "wide", "full"] as const).map((size) => (
        <Container key={size} size={size} style={{ background: "var(--bg-subtle)" }}>
          <div style={box}>size="{size}"</div>
        </Container>
      ))}
    </Stack>
  ),
};

export const GridRatios: StoryObj = {
  render: () => (
    <Stack gap={8}>
      {(["1:1", "5:7", "golden"] as const).map((ratio) => (
        <Grid key={ratio} ratio={ratio}>
          <GridItem span={1}>
            <div style={box}>ratio="{ratio}" A</div>
          </GridItem>
          <GridItem span={1}>
            <div style={box}>B</div>
          </GridItem>
        </Grid>
      ))}
      <Grid columns={12}>
        <GridItem span={4}>
          <div style={box}>span 4</div>
        </GridItem>
        <GridItem span={8}>
          <div style={box}>span 8</div>
        </GridItem>
      </Grid>
    </Stack>
  ),
};

export const StackDirections: StoryObj = {
  render: () => (
    <Stack gap={6}>
      <Stack gap={2}>
        <div style={box}>column 1</div>
        <div style={box}>column 2</div>
      </Stack>
      <Stack gap={2} direction="row">
        <div style={box}>row 1</div>
        <div style={box}>row 2</div>
      </Stack>
    </Stack>
  ),
};

export const Dividers: StoryObj = {
  render: () => (
    <Stack gap={6}>
      <Divider />
      <Divider strength="strong" />
      <Divider label="EXHIBITION" />
      <Stack direction="row" gap={4} style={{ height: 32 }}>
        <span>A</span>
        <Divider orientation="vertical" />
        <span>B</span>
      </Stack>
    </Stack>
  ),
};

export const DividerPlayground: StoryObj<typeof Divider> = {
  name: "Divider",
  render: (args) => <Divider {...args} />,
  args: {
    label: "",
    strength: "default",
    orientation: "horizontal",
  },
  argTypes: {
    label: { control: "text" },
    strength: { control: "select", options: ["default", "strong"] },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
  },
};
