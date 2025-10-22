import type { BaseClipProps } from "./stvideo";
import * as StVideo from "./stvideo";
import { Col, Loader, Row } from "./video";

export function SKVideo(props: BaseClipProps) {
  return <Loader filename="/home/deck/Videos/challange.mkv" {...props} />;
}

export function MainVideo() {
  return (
    <Row>
      <Loader
        filename="/home/deck/Videos/SKVideo/Jump/Jump_Dash.png"
        length={100}
      />
      <SKVideo start={200} end={300} />
      <Loader
        filename="/home/deck/Videos/SKVideo/Jump/Jump_Dash.png"
        length={100}
      />
    </Row>
  );
}
