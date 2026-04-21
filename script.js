function add() {
  let input = document.getElementById("input");
  let list = document.getElementById("list");

  if (input.value === "") return;

  list.innerHTML += 
    "<li onclick='done(this)'>" + 
      input.value + 
      " <button onclick='del(this)'>❌</button>" + 
    "</li>";

  input.value = "";
}

function done(el) {
  if (el.style.textDecoration === "line-through") {
    el.style.textDecoration = "none";
  } else {
    el.style.textDecoration = "line-through";
  }
}

function del(btn) {
  btn.parentElement.remove();
}