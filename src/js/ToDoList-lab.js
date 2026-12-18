let close = document.getElementsByClassName("close");
for (let i = 0; i < close.length; i++) {
  close[i].addEventListener("click", function () {
    this.parentElement.style.display = "none";
  });
}

let myNodelist = document.getElementsByTagName("LI");

for (let i = 0; i < myNodelist.length; i++) {
    addDeleteButton(myNodelist[i]);
}
function newTask() {
  let task = document.getElementById("myInput").value;
  if (task === "") {
    alert("Please enter a task!");
    return;
  }
  let li = document.createElement("li");
  let text = document.createTextNode(task);
  li.append(text);
  addDeleteButton(li);
  let list = document.getElementById("myUL");
  list.append(li);
  document.getElementById("myInput").value = "";
}

function addDeleteButton(li) {
  let btn = document.createElement("button");
  let text = document.createTextNode("Delete");

  btn.append(text);
  btn.className = "close";

  btn.addEventListener("click", function () {
    li.style.display = "none";
  });

  li.append(btn);
}
let list = document.querySelector("ul");

list.addEventListener("click", function (event) {
    if (event.target.tagName === "LI") {
        event.target.classList.toggle("checked");
    }
});
