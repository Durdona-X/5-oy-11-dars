import { elCardTemplate, elTodosContainer } from "./html.js";

export function ui(todos) {
  elTodosContainer.innerHTML = null;
  todos.forEach((element) => {
    const clone = elCardTemplate.cloneNode(true).content;
    clone.querySelector(".js-title").innerText = element.title
      ? element.title
      : "No title";

    clone.querySelector(".js-text").innerText = element.innerText
      ? element.text
      : "No text";
    clone.querySelector(".js-edit").id = element.id;

    elTodosContainer.appendChild(clone);
  });
}
