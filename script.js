let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Add Task

function addTask(){

    let taskName = document.getElementById("taskInput").value;
    let category = document.getElementById("category").value;
    let priority = document.getElementById("priority").value;
    let date = document.getElementById("date").value;


    if(taskName.trim()==""){
        alert("Please enter a task!");
        return;
    }


    let task = {

        id: Date.now(),

        name: taskName,

        category: category,

        priority: priority,

        date: date,

        completed:false

    };


    tasks.push(task);


    saveTasks();

    displayTasks();


    document.getElementById("taskInput").value="";

}



// Display Tasks

function displayTasks(){


    let list = document.getElementById("taskList");

    list.innerHTML="";


    let search = document.getElementById("search").value.toLowerCase();

    let filter = document.getElementById("filter").value;



    tasks

    .filter(task=>{

        if(filter=="Completed")
            return task.completed;

        if(filter=="Pending")
            return !task.completed;

        return true;

    })


    .filter(task=>

        task.name.toLowerCase().includes(search)

    )


    .forEach(task=>{


        let li=document.createElement("li");


        li.className="task";


        if(task.completed){

            li.classList.add("completed");

        }



        li.innerHTML=`

        <div class="task-info">


        <strong>${task.name}</strong>


        <span>
        📂 ${task.category}
        |
        📅 ${task.date || "No date"}
        </span>


        <span class="badge ${task.priority.toLowerCase()}">

        ${task.priority}

        </span>


        </div>



        <div class="actions">


        <button onclick="completeTask(${task.id})">

        ✔

        </button>


        <button onclick="editTask(${task.id})">

        ✏️

        </button>



        <button onclick="deleteTask(${task.id})">

        ❌

        </button>


        </div>


        `;



        list.appendChild(li);


    });



    updateDashboard();

}





// Complete Task

function completeTask(id){


    tasks = tasks.map(task=>{


        if(task.id==id){

            task.completed=!task.completed;

        }


        return task;


    });


    saveTasks();

    displayTasks();


}




// Delete Task

function deleteTask(id){


    tasks = tasks.filter(task=>task.id!=id);


    saveTasks();

    displayTasks();


}





// Edit Task

function editTask(id){


    let task = tasks.find(t=>t.id==id);


    let newName = prompt(
        "Edit task:",
        task.name
    );


    if(newName!=null && newName.trim()!=""){

        task.name=newName;

    }


    saveTasks();

    displayTasks();


}





// Save Data

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}



// Dashboard Update

function updateDashboard(){


    let total = tasks.length;


    let completed = tasks.filter(
        t=>t.completed
    ).length;



    let percentage = total==0 ?
    0 :
    Math.round(
        (completed/total)*100
    );



    document.getElementById("total")
    .innerHTML=total;



    document.getElementById("completed")
    .innerHTML=completed;



    document.getElementById("score")
    .innerHTML=percentage+"%";



    document.getElementById("progressBar")
    .style.width=percentage+"%";


}





// Dark Mode

document.getElementById("themeBtn")
.onclick=function(){


    document.body.classList.toggle("dark");


    if(
    document.body.classList.contains("dark")
    ){

        this.innerHTML="☀️ Light Mode";

    }

    else{

        this.innerHTML="🌙 Dark Mode";

    }


};



// Initial Load

displayTasks();