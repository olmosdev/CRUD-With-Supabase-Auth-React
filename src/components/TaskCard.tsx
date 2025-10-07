import type {Task} from "../context/TaskContext"
import {useTasks} from "../context/TaskContext"

type TaskCardProps = {
    task: Task
}

export default function TaskCard({ task }: TaskCardProps) {

const { deleteTask, updateTasks } = useTasks()

    const handleDelete =  () => {
        deleteTask(task.id)
    }

    const handleToggleDone =  () => {
        updateTasks(task.id, { done: !task.done });
    }

    return (
        <div className="card card-body">
            <h1 className="h5">{task.id} - {task.name}</h1>
            <span>{task.done ? "Done ✔️" : "Not done ❌"}</span>
            <div className="ms-auto">
                <button onClick={() => handleDelete()}>
                    Delete
                </button>
                <button onClick={() => handleToggleDone()}>
                    Done
                </button>
            </div>
        </div>
    )
}
