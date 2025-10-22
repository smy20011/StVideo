import * as StVideo from "./stvideo";

/**
 * Creates a node that plays all the child clips one by one.
 */
export function Row({ children, ...props }: StVideo.BaseClipProps) {
  return <row {...props}>{...children ?? []}</row>;
}

/**
 * Creates a node that stack all its children clips together, all clips are played at once.
 */
export function Col({ children, ...props }: StVideo.BaseClipProps) {
  return <column {...props}>{...children ?? []}</column>;
}

export function Loader(props: StVideo.LoaderProps) {
  if (!props.filename) {
    throw new Error("Loader resource is empty");
  }
  return <loader {...props} />;
}
