const transformTask = ({
    id,
    title,
    subject,
    status,
    priority,
    completion
}) => {

    return {
        id,
        title,
        subject,
        status,
        priority,
        completion,
        isCompleted: status === "completed"
    };
};


const transformTasks = (tasks = []) => {

    return tasks.map(task => transformTask(task));
};

const transformStudent = ({
    id,
    name,
    email,
    enrolledSubjects = []
}) => {

    return {
        id,
        name,
        email,
        totalSubjects: enrolledSubjects.length,
        enrolledSubjects
    };
};


const transformStats = ({
    totalTasks,
    tasksPerStatus,
    tasksPerPriority,
    averageCompletionRate,
    mostActiveSubject
}) => {

    return {
        totalTasks,
        tasksPerStatus,
        tasksPerPriority,
        averageCompletionRate,
        mostActiveSubject
    };
};


module.exports = {
    transformTask,
    transformTasks,
    transformStudent,
    transformStats
};
