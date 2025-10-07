import { useEffect, useState } from "react"
import { supabase } from "../supabase/client"
import { useNavigate } from "react-router";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

import { useTasks } from "../context/TaskContext";

export default function Home() {
    const navigate = useNavigate();
    const [showTasksDone, setShowTasksDone] = useState(false);


    const obj = useTasks();
    console.log(obj)

    useEffect(() => {
        const checkUser = async () => {
            const { data } = await supabase.auth.getUser();
            if (!data.user) {
                navigate('/login');
            }
        };
        checkUser();
    }, [navigate])

    return (
        <div className="row pt-4">

            <TaskForm />

            <header className="d-flex justify-content-between my-3">
                <span className="h5">{showTasksDone ? `Done Tasks` : "Tasks"}</span>
                <button
                    onClick={() => setShowTasksDone(!showTasksDone)}
                    className="btn btn-dark btn-sm"
                >
                    {showTasksDone ? "Show tasks to do" : "Show tasks done"}
                </button>
            </header>

            <TaskList done={showTasksDone} />
        </div>
    )
}
