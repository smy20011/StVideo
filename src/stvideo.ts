export function createClip(type: any, props: any, ...children: any) {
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
