import { useState, type FormEvent } from "react";

import { useTasks } from "../context/TaskContext";

export default function TaskForm() {

    const [taskName, setTaskName] = useState("")
    const { createTask, adding } = useTasks()

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        createTask(taskName)
        setTaskName("")
    };

    return (
        <form className="card card-body" onSubmit={handleSubmit}>
            <input
                type="text"
                name="taskName"
                required
                placeholder="Write a task name"
                onChange={(e) => setTaskName(e.target.value)}
                className="form-control"
                value={taskName}
            />
            <div className="bg-dark ms-auto">
                <button disabled={adding}>
                    { adding ? "Adding..." : "Add" }
                </button>
            </div>
        </form>
    )
}
