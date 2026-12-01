const saveButton = document.getElementById("save-button")
const list = document.getElementById("list")
let taskArray = []
let editIndex = -1

saveButton.addEventListener("click",addTask)

function addTask() {
    let inputValue =  document.getElementById("input-value").value
    let descValue = document.getElementById("desc-value").value
    let inputObject = {
            title: inputValue,
            description: descValue,
    }

    if (inputValue === "")return
    if (editIndex !== -1) {
        taskArray.splice(editIndex,1,inputObject)
        editIndex = -1
        saveButton.innerText="Add Task"
    }   else {   
        taskArray.push(inputObject)
    }
    localStorage.setItem("tasks", JSON.stringify(taskArray))
    displayTasks()
}

function displayTasks(){
    list.innerHTML = ""
    let tasks=JSON.parse(localStorage.getItem("tasks"))
    tasks.forEach((task , index) => createTaskElement(task , index))
    
}

function createTaskElement(task , index){
    let li = document.createElement("li")
    let span = document.createElement("span")
    let editButton = document.createElement("button")
    let deleteButton = document.createElement("button")
    let p = document.createElement("p")

    editButton.classList.add("edit-button")
    deleteButton.classList.add("delete-button")

    span.innerText=task.title
    editButton.innerText="Edit"
    deleteButton.innerText="Delete"
    p.innerText= task.description
    li.appendChild(span)
    li.appendChild(editButton)
    li.appendChild(deleteButton)
    li.appendChild(p) 

    list.appendChild(li) 
    document.getElementById("input-value").value=""
    document.getElementById("desc-value").value = ""

    deleteButton.addEventListener("click",() => deleteTask(index))
    editButton.addEventListener("click",() => editTask(task,index))
}

function deleteTask(taskIndex){
    taskArray = taskArray.filter((item, index) => index!==taskIndex)
    localStorage.setItem("tasks",JSON.stringify(taskArray))
    displayTasks()
}

function editTask(task,index){
    saveButton.innerText = "Update Task"
    editIndex = index
    document.getElementById("input-value").value = task.title
    document.getElementById("desc-value").value = task.description
}

displayTasks()