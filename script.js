let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks(){
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");

        li.textContent = task.text;

        if(task.completed){
            li.classList.add("completed");
        }

        li.onclick = function(){
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";

        deleteBtn.onclick = function(){
            tasks.splice(index,1);
            saveTasks();
        };

        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

function addTask(){

    let input = document.getElementById("taskInput");
    let text = input.value;

    if(text === ""){
        alert("Enter a task");
        return;
    }

    tasks.push({text:text, completed:false});

    input.value = "";

    saveTasks();
}

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

displayTasks();