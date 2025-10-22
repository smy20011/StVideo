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
    props.id = "clip" + Math.floor(Math.random() * 1000).toString();
  }
  if (props.start === undefined) {
    props.start = 0;
  }
  if (props.end === undefined) {
    props.end = props.start + props.length;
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

interface ClipPlacement {
  clip: Clip;
  start: number;
}

export class Renderer {
  clips: ClipPlacement[] = [];
  total_length: number = 0;

  private renderInner(clip: Clip, time: number): number {
    if (clip.type === "loader") {
      this.emit(clip, time);
      return getLength(clip);
    } else if (clip.type === "row") {
      let currentTime = time;
      for (let child of clip.children ?? []) {
        currentTime += this.renderInner(child, currentTime);
      }
      return currentTime - time;
    } else if (clip.type === "column") {
      let maxLength = 0;
      for (let child of clip.children ?? []) {
        maxLength = Math.max(maxLength, this.renderInner(child, time));
      }
      return maxLength;
    }
    throw new Error("Unknown clip " + JSON.stringify(clip));
  }

  private emit(clip: Clip, start: number) {
    this.clips.push({ clip, start });
  }

  render(clip: Clip): ClipPlacement[] {
    this.clips = [];
    this.total_length = this.renderInner(clip, 0);
    return this.clips;
  }

  renderMlt(clip: Clip): string {
    this.render(clip);
    const result = `
      <mlt LC_NUMERIC="C" version="7.33.0">
      <profile description="automatic" width="1280" height="720" progressive="1" sample_aspect_num="1" sample_aspect_den="1" display_aspect_num="16" display_aspect_den="9" frame_rate_num="60" frame_rate_den="1" colorspace="709"/>
      <producer id="black" in="00:00:00.000" out="00:03:12.683">
        <property name="length">00:03:12.700</property>
        <property name="eof">pause</property>
        <property name="resource">0</property>
        <property name="aspect_ratio">1</property>
        <property name="mlt_service">color</property>
        <property name="mlt_image_format">rgba</property>
        <property name="set.test_audio">0</property>
      </producer>
      <playlist id="background">
        <entry producer="black" in="00:00:00.000" out="00:03:12.683"/>
      </playlist>
${this.clips.map(this.renderClipMlt).join("\n")}
        <tractor>
          <track producer="background"/>
${this.clips
  .reverse()
  .map((_, idx) => `            <track producer="playlist${idx}" />`)
  .join("\n")}
        </tractor>
      </mlt>
    `;
    return result;
  }

  private renderClipMlt(clipPlacement: ClipPlacement, idx: number) {
    const props = clipPlacement.clip.props as LoaderProps;
    return `
        <producer id="${props.id}">
          <property name="resource">${props.filename}</property>
          <property name="eof">pause</property>
        </producer>
        <playlist id="playlist${idx}">
          <blank length="${clipPlacement.start}"/>
          <entry producer="${props.id}" in="${props.start}" out="${props.end}"/>
        </playlist>
    `;
  }
}
