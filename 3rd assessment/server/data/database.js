const sampleData = Object.freeze({
    students: Object.freeze([
        Object.freeze({
            id: "student-001",
            name: "Jayanth",
            email: "jayanth@gmail.com"
        })
    ]),

    subjects: Object.freeze([
        Object.freeze({ id: 1, name: "JavaScript" }),
        Object.freeze({ id: 2, name: "React" }),
        Object.freeze({ id: 3, name: "Node.js" })
    ]),

    tasks: Object.freeze([
        Object.freeze({
            id: "task-001",
            title: "Learn JavaScript",
            subject: "JavaScript",
            status: "pending",
            priority: "high",
            completion: 0
        }),

        Object.freeze({
            id: "task-002",
            title: "Practice React",
            subject: "React",
            status: "completed",
            priority: "medium",
            completion: 100
        }),

        Object.freeze({
            id: "task-003",
            title: "Learn Node.js",
            subject: "Node.js",
            status: "pending",
            priority: "low",
            completion: 30
        })
    ])
});

function createDatabase(initialData = sampleData) {
    let students = [...initialData.students];
    let subjects = [...initialData.subjects];
    let tasks = [...initialData.tasks];
    const addTask = ({ title, subject, priority = "medium", status = "pending", completion = 0 }) => {
        const newTask = {
            id: "task-" + Date.now(),
            title,
            subject,
            status,
            priority,
            completion
        };
        tasks = [...tasks, newTask];
        return newTask;
    };

    const getTask = (id) => {
        return tasks.find(({ id: taskId }) => taskId === id) || null;
    };

    const updateTask = (id, updates) => {
        let updatedTask = null;
        tasks = tasks.map(task => {
            if (task.id === id) {
                updatedTask = {
                    ...task,
                    ...updates,
                    id: task.id
                };
                return updatedTask;
            }

            return task;
        });
        return updatedTask;
    };

    const deleteTask = (id) => {
        const task = getTask(id);
        if (!task) {
            return null;
        }
        tasks = tasks.filter(({ id: taskId }) => taskId !== id);
        return task;
    };

    const getAllTasks = ({
        status,
        priority,
        subject,
        sortBy,
        order = "asc",
        limit
    } = {}) => {
        let result = [...tasks];
        if (status) {
            result = result.filter(task => task.status === status);
        }
        if (priority) {
            result = result.filter(task => task.priority === priority);
        }
        if (subject) {
            result = result.filter(task => task.subject === subject);
        }
        if (sortBy) {
            result = [...result].sort((a, b) => {

                const valueA = a?.[sortBy] ?? "";
                const valueB = b?.[sortBy] ?? "";

                const comparison = String(valueA).localeCompare(String(valueB));

                return order === "desc" ? -comparison : comparison;
            });
        }
        if (Number.isInteger(limit) && limit >= 0) {
            result = result.slice(0, limit);
        }
        return result;
    };

    const getStats = () => {
        const stats = tasks.reduce((result, task) => {
            result.totalTasks++;
            result.tasksPerStatus[task.status] =
                (result.tasksPerStatus[task.status] || 0) + 1;

            result.tasksPerPriority[task.priority] =
                (result.tasksPerPriority[task.priority] || 0) + 1;

            result.totalCompletion += task.completion || 0;

            result.subjectCount[task.subject] =
                (result.subjectCount[task.subject] || 0) + 1;

            return result;

        }, {
            totalTasks: 0,
            totalCompletion: 0,
            tasksPerStatus: {},
            tasksPerPriority: {},
            subjectCount: {}
        });


        const averageCompletionRate = stats.totalTasks
            ? stats.totalCompletion / stats.totalTasks
            : 0;

        const mostActiveSubject = Object.entries(stats.subjectCount)
            .sort((a, b) => b[1] - a[1])[0]?.[0] || null;


        return {
            totalTasks: stats.totalTasks,
            tasksPerStatus: stats.tasksPerStatus,
            tasksPerPriority: stats.tasksPerPriority,
            averageCompletionRate,
            mostActiveSubject
        };
    };


    // Returning functions so they can be used outside
    return {
        addTask,
        getTask,
        updateTask,
        deleteTask,
        getAllTasks,
        getStats
    };
}


module.exports = {
    createDatabase,
    sampleData
};
