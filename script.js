let todoApp = {
    tasks: [],
    addTask(task){
        if(task === ''){
            alert("Please enter task!!")
            return;
        }
        this.tasks.push({text: task, completed: false})
        this.renderTask();
    },

    toggleTask(index){
        this.tasks[index].completed = !this.tasks[index].completed;
        this.renderTask();
    },

    removeCompletedTask(){
        this.tasks = this.tasks.filter(task => !task.completed);
        this.renderTask();
    },

    renderTask(){
        let taskList = document.getElementById("taskList");
        taskList.innerHTML = '';

        this.tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.textContent = task.text;
            li.onclick = () => this.toggleTask(index);

            if(task.completed){
                li.classList.add('completed');
            }

            taskList.appendChild(li);
        })
    }
}

document.getElementById("addTask").onclick = () => {
    let taskInput = document.getElementById("taskInput");
    todoApp.addTask(taskInput.value);
    taskInput.value = '';

}