var taskInput = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var taskList = document.getElementById("taskList");

function addTask(){
  var text = taskInput.value.trim();
  if(text === "") return;

  
  var li = document.createElement("li");

  
  var span = document.createElement("span");
  span.innerText = text;

  
  span.onclick = function(){
    span.classList.toggle("done");
  };

  var delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.className = "del";
  delBtn.onclick = function(){
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);

  taskInput.value = "";
}

addBtn.onclick = addTask;

taskInput.addEventListener("keydown", function(e){
  if(e.key === "Enter"){
    addTask();
  }
});