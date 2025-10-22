interface Clip {
  type: string;
  props: BaseClipProps;
  children?: Clip[];
}

export function createClip(type: any, props: any, ...children: Clip[]): Clip {
  if (props === null) {
    props = {};
  }
  if (props.id === undefined) {
    props.id = Math.random().toString();
  }
  if (typeof type === "function") {
    return type.call(null, { ...props, children });
  }
  return { type, props, children };
}

export interface BaseClipProps {
  id?: string;
  name?: string;
  length?: number;
  start?: number;
  end?: number;
  children?: BaseClipProps[];
}

export interface LoaderProps extends BaseClipProps {
  filename?: string;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      row: BaseClipProps;
      column: BaseClipProps;
      loader: LoaderProps;
    }
  }
}

function getLength(clip: Clip) {
  if (clip.props.length !== undefined) {
    return clip.props.length;
  }
  if (clip.props.start !== undefined && clip.props.end !== undefined) {
    return clip.props.end - clip.props.start;
  }
  throw new Error("Invalid Clip length for clip: " + clip);
}

interface RenderResult {
  clips: {
    start: number;
    clip: Clip;
  }[];
  length: number;
}

export function render(clip: Clip, time: number): RenderResult {
  if (clip.type === "loader") {
    return { clips: [{ clip, start: time }], length: getLength(clip) };
  } else if (clip.type === "row") {
    let currentTime = time;
    let clips = [];
    for (let child of clip.children ?? []) {
      let renderChild = render(child, currentTime);
      clips.push(...renderChild.clips);
      currentTime += renderChild.length;
    }
    return { clips, length: currentTime - time };
  } else if (clip.type === "column") {
    let clips = [];
    let maxLength = 0;
    for (let child of clip.children ?? []) {
      let renderChild = render(child, time);
      clips.push(...renderChild.clips);
      maxLength = Math.max(maxLength, renderChild.length);
    }
    return { clips, length: maxLength };
  }
  throw new Error("Unknown clip " + JSON.stringify(clip));
}
