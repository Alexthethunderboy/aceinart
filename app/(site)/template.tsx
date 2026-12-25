import { ViewTransition } from "react";

/** Each new page arrives as three slabs, sliding in from alternate sides. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="slabs" exit="under" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
