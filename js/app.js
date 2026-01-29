import { elForm, elTodosContainer } from "./html.js";
import { loader } from "./loader.js";
import { ui } from "./ui.js";

let state = null;
let editedId = null;

function stateChanger(value) {
  state = value;
  ui(state);
}

loader(true);
fetch("https://json-api.uz/api/project/muhammaddiyor-afandim/todos")
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    stateChanger(res.data);
  })
  .catch(() => {})
  .finally(() => {
    loader(false);
  });

function edit(editedTodo) {
  fetch(
    "https://json-api.uz/api/project/muhammaddiyor-afandim/todos/" +
      editedTodo.id,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(editedTodo),
    }
  )
    .then((res) => {
      return res.json();
    })
    .then((res) => {
      const result = state.map((el) => {
        if (el.id === res.id) {
          return res;
        } else {
          return el;
        }
      });

      stateChanger(result);
      editModal.close();
    })
    .catch(() => {})
    .finally(() => {});
}

elForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(elForm);
  const result = { id: editedId };
  formData.forEach((value, key) => {
    result[key] = value;
  });
  edit(result);
});

elTodosContainer.addEventListener("click", (evt) => {
  if (evt.target.classList.contains("js-edit")) {
    editModal.showModal();
    const data = state.find((el) => el.id == evt.target.id);

    elForm.title.value = data.title;
    elForm.text.value = data.text;
    elForm.status.value = data.status;
    editedId = data.id;
  }
});
