const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

const API_URL = "http://localhost:5000/api/tasks";

const token = localStorage.getItem("token");

// Load all tasks
async function loadTasks() {

    try {

        const response = await fetch(API_URL, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const tasks = await response.json();

        taskList.innerHTML = "";

        tasks.forEach(task => {

            taskList.innerHTML += `
                <div class="task">
                    <h3>${task.title}</h3>
                    <p>${task.description}</p>
                    <p><strong>Status:</strong> ${task.status}</p>
                </div>
            `;

        });

    } catch (error) {

        console.log(error);

    }

}

// Add Task
taskForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const status = document.getElementById("status").value;

    await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },

        body: JSON.stringify({
            title,
            description,
            status
        })

    });

    taskForm.reset();

    loadTasks();

});

loadTasks();