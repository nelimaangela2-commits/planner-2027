
// Wait until the HTML page has fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Get all sidebar navigation links
    const navLinks = document.querySelectorAll(".nav-link");

    // Get all the different page sections
    const pages = document.querySelectorAll(".page");

    // Add a click event to every navigation link
    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            // Prevent the browser from jumping to another URL
            event.preventDefault();

            // Get the page name from the data-page attribute
            const selectedPage = link.getAttribute("data-page");

            // Hide all page sections
            pages.forEach(function (page) {
                page.classList.remove("active");
            });

            // Remove the active style from all navigation links
            navLinks.forEach(function (navLink) {
                navLink.classList.remove("active");
            });

            // Show the selected page
            const pageToShow = document.getElementById(selectedPage);

            if (pageToShow) {
                pageToShow.classList.add("active");
            }

            // Highlight the selected navigation link
            link.classList.add("active");
        });

    });

    // Change the greeting according to the current time
    const greeting = document.querySelector(".greeting");

    if (greeting) {
        const hour = new Date().getHours();

        if (hour < 12) {
            greeting.textContent = "Good morning!";
        } else if (hour < 18) {
            greeting.textContent = "Good afternoon!";
        } else {
            greeting.textContent = "Good evening!";
        }
    }

});


// ==============================
// TODAY'S TASKS FUNCTIONALITY
// ==============================

document.addEventListener("DOMContentLoaded", function () {

    // Get the HTML elements we need
    const taskForm = document.getElementById("taskForm");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    const taskSummary = document.getElementById("taskSummary");
    const taskDate = document.getElementById("taskDate");

    // Stop if the task elements are not on this page
    if (!taskForm || !taskInput || !taskList) return;

    // Display today's date
    taskDate.textContent = new Date().toLocaleDateString("en-KE", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    // Load previously saved tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem("plannerTasks")) || [];

    // Save tasks in the browser
    function saveTasks() {
        localStorage.setItem("plannerTasks", JSON.stringify(tasks));
    }

    // Display all tasks on the dashboard
    function displayTasks() {

        // Clear the current task list
        taskList.innerHTML = "";

        // Go through each task
        tasks.forEach(function (task) {

            // Create a list item
            const listItem = document.createElement("li");
            listItem.className = "task-item";

            if (task.completed) {
                listItem.classList.add("completed");
            }

            // Create a checkbox
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;

            // Update task when checkbox is clicked
            checkbox.addEventListener("change", function () {
                task.completed = checkbox.checked;
                saveTasks();
                displayTasks();
            });

            // Create the task text
            const taskText = document.createElement("span");
            taskText.textContent = task.name;

            // Create the delete button
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "×";
            deleteButton.className = "delete-task";
            deleteButton.setAttribute("aria-label", "Delete task");

            // Delete the selected task
            deleteButton.addEventListener("click", function () {
                tasks = tasks.filter(function (item) {
                    return item.id !== task.id;
                });

                saveTasks();
                displayTasks();
            });

            // Add everything to the list item
            listItem.appendChild(checkbox);
            listItem.appendChild(taskText);
            listItem.appendChild(deleteButton);

            // Add the task to the dashboard
            taskList.appendChild(listItem);
        });

        // Update the task counter
        const completedTasks = tasks.filter(function (task) {
            return task.completed;
        }).length;

        taskSummary.textContent =
            `${completedTasks} of ${tasks.length} tasks completed`;
    }

    // Add a new task when the form is submitted
    taskForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get the task entered by the user
        const taskName = taskInput.value.trim();

        if (taskName === "") return;

        // Create a new task object
        const newTask = {
            id: Date.now(),
            name: taskName,
            completed: false
        };

        // Add the task to the array
        tasks.push(newTask);

        // Save and display the updated tasks
        saveTasks();
        displayTasks();

        // Clear the input field
        taskInput.value = "";
    });

    // Display saved tasks when the page loads
    displayTasks();

});
