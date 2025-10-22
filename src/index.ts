import { MainVideo } from "./skvideo";
import { render } from "./stvideo";

console.log(JSON.stringify(MainVideo(), null, 2));
console.log(JSON.stringify(render(MainVideo(), 0), null, 2));
