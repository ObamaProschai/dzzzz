class TodoList {
    constructor(name) {
        this.name = name;
        this.tasks = [];
        this.nextId = 1;
    }

    addTask(text) {
        const task = {
            id: this.nextId++,
            text: text,
            done: false,
            created: new Date()
        };
        this.tasks.push(task);
        return task;
    }

    markAsDone(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        if (task) {
            task.done = true;
            return true;
        }
        return false;
    }

    removeTask(taskId) {
        const index = this.tasks.findIndex(task => task.id === taskId);
        if (index !== -1) {
            this.tasks.splice(index, 1);
            return true;
        }
        return false;
    }

    getAllTasks() {
        return [...this.tasks];
    }

    getDoneTasks() {
        return this.tasks.filter(task => task.done);
    }

    getUndoneTasks() {
        return this.tasks.filter(task => !task.done);
    }

    getStats() {
        const total = this.tasks.length;
        const done = this.getDoneTasks().length;
        const undone = this.getUndoneTasks().length;
        
        return {
            total: total,
            done: done,
            undone: undone
        };
    }
}


console.log("=== Проверка TodoList ===");


const myList = new TodoList("Мои дела");
console.log("Создан список:", myList.name);


console.log("\n--- Добавляем задачи ---");
myList.addTask("Купить хлеб");
myList.addTask("Сделать уроки");
myList.addTask("Позвонить другу");
myList.addTask("Почитать");

console.log("Все задачи:");
console.log(myList.getAllTasks());


console.log("\n--- Отмечаем задачу выполненной ---");
myList.markAsDone(1);
console.log("Задача 1 выполнена");


console.log("\n--- Удаляем задачу ---");
myList.removeTask(3);
console.log("Задача 3 удалена");


console.log("\n--- Статистика ---");
console.log(myList.getStats());

console.log("\n--- Выполненные ---");
console.log(myList.getDoneTasks());

console.log("\n--- Невыполненные ---");
console.log(myList.getUndoneTasks());

console.log("\n--- Все задачи сейчас ---");
console.log(myList.getAllTasks());