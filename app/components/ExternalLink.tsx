import type { ComponentPropsWithoutRef } from "react";

export default function ExternalLink(props: ComponentPropsWithoutRef<"a">) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}
