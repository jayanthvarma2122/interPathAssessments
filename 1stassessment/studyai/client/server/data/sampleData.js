const student = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    enrolledSubjects: ["JavaScript", "React", "Node.js"],
    createdAt: new Date("2026-12-01")
};

const tasks = [
    {
        id: 1,
        title: "Complete JavaScript Basics",
        subject: "JavaScript",
        status: "pending",
        priority: "high",
        dueDate: new Date("2026-12-05")
    },
    {
        id: 2,
        title: "Build React Components",
        subject: "React",
        status: "completed",
        priority: "medium",
        dueDate: new Date("2026-11-28")
    },
    {
        id: 3,
        title: "Learn Node.js",
        subject: "Node.js",
        status: "in-progress",
        priority: "high",
        dueDate: new Date("2026-12-10")
    },
    {
        id: 4,
        title: "Practice JavaScript Functions",
        subject: "JavaScript",
        status: "pending",
        priority: "low",
        dueDate: new Date("2026-12-08")
    },
    {
        id: 5,
        title: "Complete React Assignment",
        subject: "React",
        status: "completed",
        priority: "medium",
        dueDate: new Date("2026-11-30")
    }
];

function getTasksByStatus(tasks, status) {
    const filteredTasks = tasks.filter((task) => {
        return task.status === status;
    });
    return filteredTasks;
}

function getStudentSummary(student, tasks) {
    const totalTasks = tasks.length;
    const pendingTasks = getTasksByStatus(tasks, "pending").length;
    const completedTasks = getTasksByStatus(tasks, "completed").length;
    const inProgressTasks = getTasksByStatus(tasks, "in-progress").length;
    const summary = `Student: ${student.name} (${student.email})
Enrolled in: ${student.enrolledSubjects.join(", ")}
Total Tasks: ${totalTasks} | Pending: ${pendingTasks} | Completed: ${completedTasks} | In-Progress: ${inProgressTasks}`;

    return summary;
}

const overdueTasks= getOverdueTasks(tasks);
function getOverdueTasks(tasks) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return tasks.filter((task) => {
        const dueDate = new Date(task.dueDate);
        dueDate.setHours(0, 0, 0, 0);
        return (
            dueDate < today &&
            task.status !== "completed"
        );
    });
}

console.log(getStudentSummary(student, tasks));
console.log("\nPending Tasks:");
console.log(getTasksByStatus(tasks, "pending"));
console.log("\nCompleted Tasks:");
console.log(getTasksByStatus(tasks, "completed"));
console.log("\nOverdue Tasks:");
console.log(getOverdueTasks(tasks));
