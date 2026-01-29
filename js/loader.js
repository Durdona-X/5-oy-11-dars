import { elLoader } from "./html.js";

export function loader(bool) {
  if (bool) {
    elLoader.classList.remove("none");
  } else {
    elLoader.classList.add("none");
  }
}
