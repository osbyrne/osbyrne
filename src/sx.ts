import type { Html } from "effect/ui/html";

type StylexProps = Readonly<{
  className?: string;
  style?: Readonly<Record<string, string | number>>;
}>;

type Styleable<Out> = {
  class(...tokens: ReadonlyArray<string | false | null | undefined>): Out;
};

type WithStyle<Out> = {
  style(style: Html.Style): Out;
};

export const sx = <Out extends WithStyle<Out>>(
  element: Styleable<Out>,
  props: StylexProps,
): Out => {
  const next = element.class(props.className);
  if (!props.style) {
    return next;
  }
  const styleObj: Record<string, string> = {};
  for (const [key, value] of Object.entries(props.style)) {
    styleObj[key] = String(value);
  }
  return next.style(styleObj as Html.Style);
};
