
import { useEffect } from "react"
import { useTasks } from "../context/TaskContext"
import TaskCard from "./TaskCard";

import type { TaskContextType } from "../context/TaskContext"

type TaskListProps = {
    done: boolean
}

export default function TaskList( {done = false}: TaskListProps ) {

    const { tasks, getTasks, loading }: TaskContextType = useTasks()
    console.log(tasks)

    useEffect(() => {
        getTasks(done)
    }, [done])

    function renderTasks() {
        if (loading) {
            return <p>Loading...</p>;
        } else if (tasks.length === 0) {
            return <p>No tasks found</p>;
        } else {
            return tasks.map((task) => {
                return <TaskCard key={task.id} task={task} />;
            });
        }
    }

    return <div>{renderTasks()}</div>;

}
