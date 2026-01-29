const elForm = document.getElementById("form");

function add(newTodo) {
  fetch("https://json-api.uz/api/project/muhammaddiyor-afandim/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTodo),
  })
    .then((res) => {
      return res.json();
    })
    .then((res) => {
      location.href = "/index.html";
    })
    .catch(() => {})
    .finally(() => {});
}

elForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(elForm);
  const result = {};
  formData.forEach((value, key) => {
    result[key] = value;
  });
  add(result);
});
