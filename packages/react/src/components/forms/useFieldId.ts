import { useId } from "react";

/** Uses the given id, or generates a stable one via React's own useId. */
export const useFieldId = (id?: string): string => {
  const generated = useId();
  return id ?? generated;
};
