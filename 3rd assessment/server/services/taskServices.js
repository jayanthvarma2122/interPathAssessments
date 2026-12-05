const {createDatabase,sampleData} =require("../data/database");

const {
    transformTask,
    transformTasks,
    transformStudent,
    transformStats  
} = require("../utils/transformers");

const db = createDatabase(sampleData);

function delay(){
    const time = Math.floor(Math.round() * 301) + 200;
    return new Promise((resolve) =>{
        setTimeout(resolve, time);
    });
}
async function runWithDelay(operation){
    await delay();
    return operation();
}

async function getTaskById(id){
    try{
        if (!id) {
            throw new Error("Task ID is required");
        }
        const task = await runWithDelay(() => db.getTask(id));
        if (!task) {
            throw new Error("Task not found");
        }
        return transformTask(task);
    }catch (error) {
        throw error;
    }
}

async function createTask(taskData){
    try{
        if (!taskData){
            throw new Error("Task data is required");
        }

        if(!taskData.title || !taskData.title.trim()){
            throw new Error("Task title is required");
        }

        if(!taskData.subject || !taskData.subject.trim()){
            throw new Error("Task subject is required");
        }

        const status = taskData.status || "pending";
        const priority = taskData.priority || "medium";
        const completion = taskData.completion ?? 0;

        if (![pending, "in-progress", "completed"].includes(status)) {
            throw new Error("Invalid task status");
        }
        if (!["low", "medium", "high"].includes(priority)) {
            throw new Error("Invalid task priority");
        }

        if (typeof completion !== "number" || completion < 0 || completion > 100) {
            throw new Error("completion must be a number between 0 and 100");
        }

        const newTask = await runWithDelay(() => db.addTask({
            title: taskData.title,
            subject: taskData.subject,
            status,
            priority,
            completion
        }));    

    }catch (error) {
        throw error;
    }
}

async function getStudentById(studentId){
    return runWithDelay(()=>{
        const student = sampleData.students.find(student => student.id === studentId);
        if (!student) {
            throw new Error("Student not found");
        }
        return transformStudent(student);
    })
}

async function getAllTasks(){
    const tasks = await runWithDelay(() => db.getAllTasks());
    return transformTasks(tasks);
}

async function getTaskStats(){
    const stats = await runWithDelay(() => db.getTaskStats());
    return transformStats(stats);
}

async function getDashboardData(studentId){
    try{
        if (!studentId) {
            throw new Error("Student ID is required");
        }
        const [student, tasks, stats] = await Promise.all([
            getStudentById(studentId),
            getAllTasks(),
            getTaskStats()
        ]);
        return { student, tasks, stats };
    } catch (error) {
        throw error;
    }
}

async function fetchWithTimeout(promise,ms){
    let timeoutId;
    try{
        return await Promise.race([
            promise,
            new Promise((_, reject) => {
                timeoutId = setTimeout(() => {
                    reject(new Error("Operation timed out"));
                }, ms);
            })
        ]);
    }finally{
        clearTimeout(timeoutId);
    }
}

module.exports = {
    getTaskById,
    createTask,
    getAllTasks,
    getTaskStats,
    getDashboardData,
    fetchWithTimeout
}   