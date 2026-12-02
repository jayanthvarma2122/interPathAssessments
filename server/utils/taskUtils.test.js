const {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay,
    createTaskLogger
} = require("./taskUtils");

const test = require("node:test");
const assert = require("node:assert/strict");


const tasks = [
    {
        id: "task-001",
        title: "JavaScript",
        priority: "high",
        status: "pending",
        dueDate: "2026-12-05"
    },
    {
        id: "task-002",
        title: "React",
        priority: "medium",
        status: "completed",
        dueDate: "2026-12-03"
    },
    {
        id: "task-003",
        title: "Python",
        priority: "medium",
        status: "pending",
        dueDate: "2026-12-10"
    }
];


test("Filter high priority tasks", () => {
    const result = filterTasks(tasks, t => t.priority === "high");
    assert.equal(result.length, 1);
});


test("Sort tasks by title", () => {
    const result = sortTasks(tasks, "title");
    assert.equal(result[0].title, "JavaScript");
});


test("Generate task IDs", () => {
    const generateId = createTaskIdGenerator();

    assert.equal(generateId(), "task-001");
    assert.equal(generateId(), "task-002");
});


test("Calculate task statistics", () => {
    const result = taskStats(tasks);

    assert.equal(result.byStatus.pending, 2);
    assert.equal(result.byStatus.completed, 1);
    assert.equal(result.byPriority.high, 1);
});


test("Display task details", () => {
    const result = formatTaskForDisplay(tasks[0]);

    assert.ok(result.includes("JavaScript"));
});


test("Store task history", () => {
    const logger = createTaskLogger();

    logger.addLog("added", tasks[0]);

    assert.equal(logger.getHistory().length, 1);
});


test("Check invalid input", () => {
    assert.throws(() => filterTasks("wrong", () => true));
    assert.throws(() => taskStats("wrong"));
});
