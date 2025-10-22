import { writeFileSync, writeSync } from "node:fs";
import { MainVideo } from "./skvideo";
import { Renderer } from "./stvideo";

const video = MainVideo();
const renderer = new Renderer();
console.log(JSON.stringify(video, null, 2));
console.log(JSON.stringify(renderer.render(video), null, 2));

writeFileSync("result.mlt", renderer.renderMlt(video));
