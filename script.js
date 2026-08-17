function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    // Don't add an empty task
    if (taskText === "") {
        return;
    }

    // Create the task
    const task = document.createElement("li");
    task.className = "task";

    // Create task text
    const text = document.createElement("span");
    text.textContent = taskText;

    // Create buttons container
    const buttons = document.createElement("div");
    buttons.className = "task-buttons";

    // Create Complete button
    const completeButton = document.createElement("button");
    completeButton.textContent = "Complete";

    completeButton.onclick = function() {
        text.classList.toggle("completed");
    };

    // Create Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function() {
        task.remove();
    };

    // Put buttons together
    buttons.appendChild(completeButton);
    buttons.appendChild(deleteButton);

    // Put text and buttons into the task
    task.appendChild(text);
    task.appendChild(buttons);

    // Add task to the list
    document.getElementById("taskList").appendChild(task);

    // Clear input box
    input.value = "";
}
