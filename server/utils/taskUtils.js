const filterTasks = (tasks, criteria) => {
    if (!Array.isArray(tasks) || typeof criteria !== "function") {
        throw new Error("Invalid input");
    }

    return tasks.filter(criteria);
};


const sortTasks = (tasks, key, order = "asc") => {
    if (!Array.isArray(tasks)) {
        throw new Error("Invalid tasks");
    }

    if (order !== "asc" && order !== "desc") {
        throw new Error("Invalid order");
    }

    return [...tasks].sort((a, b) => {
        let x = a[key];
        let y = b[key];

        if (key === "dueDate") {
            x = new Date(x);
            y = new Date(y);
        }

        if (x > y) return order === "asc" ? 1 : -1;
        if (x < y) return order === "asc" ? -1 : 1;

        return 0;
    });
};


const createTaskIdGenerator = () => {
    let count = 0;

    return () => {
        count++;
        return "task-" + String(count).padStart(3, "0");
    };
};


const taskStats = (tasks) => {
    if (!Array.isArray(tasks)) {
        throw new Error("Invalid tasks");
    }

    const byStatus = {};
    const byPriority = {};

    tasks.forEach(task => {
        byStatus[task.status] = (byStatus[task.status] || 0) + 1;

        byPriority[task.priority] = (byPriority[task.priority] || 0) + 1;
    });

    return {
        byStatus,
        byPriority
    };
};


const formatTaskForDisplay = (task) => {
    if (!task || typeof task !== "object") {
        throw new Error("Invalid task");
    }

    return `ID: ${task.id}
Title: ${task.title}
Priority: ${task.priority}
Status: ${task.status}
Due Date: ${task.dueDate}`;
};


const createTaskLogger = () => {
    const history = [];

    return {
        addLog: (operation, task) => {
            history.push({
                operation: operation,
                taskId: task.id,
                time: new Date().toLocaleString()
            });
        },

        getHistory: () => history
    };
};


module.exports = {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay,
    createTaskLogger
};
