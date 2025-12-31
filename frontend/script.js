const task = document.getElementById("inputtask");
const deadline = document.getElementById("inputdeadline");
const addbutton = document.getElementById("add");
const taskContainer = document.getElementById("container");

const tasks =[];
const deadlineL =[];
addbutton.addEventListener("click", function () {
    const newTask = {
        title: task.value,
        deadline: deadline.value
    };
    tasks.push(newTask);
    console.log(tasks);
    rendertasks();

});

function rendertasks(){
    taskContainer.innerHTML = "";

    tasks.forEach(function(task1) {
        const newDiv = document.createElement("div");
        newDiv.textContent = task1.title;
        const newDiv2 = document.createElement("div");
        newDiv2.textContent = task1.deadline;
        taskContainer.appendChild(newDiv2);
        taskContainer.appendChild(newDiv);
    });
}