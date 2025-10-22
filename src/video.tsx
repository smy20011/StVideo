import * as StVideo from "./stvideo";

/**
 * Creates a node that plays all the child clips one by one.
 */
export function Row(props: StVideo.BaseClipProps) {
  return <row {...props}></row>;
}

/**
 * Creates a node that stack all its children clips together, all clips are played at once.
 */
export function Column(props: StVideo.BaseClipProps) {
  return <column {...props}></column>;
}

export function Resrouce(props: StVideo.LoaderProps) {
  if (!props.filename) {
    throw new Error("Loader resource is empty");
  }
  return <loader {...props} />;
}
