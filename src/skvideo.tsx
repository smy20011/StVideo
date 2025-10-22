import type { BaseClipProps } from "./stvideo";
import * as StVideo from "./stvideo";
import { Col, Loader, Row } from "./video";

export function SKVideo(props: BaseClipProps) {
  return <Loader filename="/home/deck/Videos/challange.mkv" {...props} />;
}

export function MainVideo() {
  return (
    <Row>
      <SKVideo start={0} end={2000} />
      <Col>
        <Loader
          filename="/home/deck/Videos/SKVideo/Jump/Jump_Dash.png"
          length={1000}
        />
        <SKVideo start={4000} end={8000} />
      </Col>
    </Row>
  );
}
