import { createContext, useContext, useState } from "react"
import { supabase } from "../supabase/client"
import type { User } from "@supabase/supabase-js";

export type Task = {
    id: string;
    name: string;
    done: boolean;
    user_id: string;
};

export type TaskContextType = {
    tasks: Task[]
    checkUser: () => Promise<User | null>
    getTasks: (done?: boolean) => Promise<void>
    createTask: (taskName: string) => Promise<void>
    updateTasks: (id: string, updatedFields: Partial<Task>) => Promise<void>
    deleteTask: (id: string) => Promise<void>
    adding: boolean
    loading: boolean
};

export const TaskContext = createContext<TaskContextType | undefined>(undefined);

type TaskContextProviderProps = {
    children: React.ReactNode
}

export const useTasks = () => {
    const context = useContext(TaskContext)
    if (!context) throw new Error("useTasks must be used within a TaskContextProvider")
    return context
}

export const TaskContextProvider = ({ children }: TaskContextProviderProps) => {

    const [tasks, setTasks] = useState<Task[]>([])
    const [adding, setAdding] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(false)


    const checkUser = async () => {
        const { data } = await supabase.auth.getUser()
        return data.user
    };

    const getTasks = async (done = false) => {
        setLoading(true)
        const user = await checkUser();

        const { error, data } = await supabase
            .from("tasks")
            .select()
            .eq("user_id", user!.id)
            .eq("done", done)
            .order("user_id", { ascending: true });

        if (error) throw error

        setTasks(data as Task[])
        setLoading(false)
    }

    const createTask = async (taskName: string) => {
        setAdding(true)

        try {
            const user = await checkUser()

            const { error, data } = await supabase
                .from("tasks")
                .insert({ name: taskName, user_id: user!.id })
                .select(); // Asegura que se retorna el nuevo registro

            if (error) throw error

            if (data && data.length > 0) {
                setTasks([...tasks, data[0]])
            }
        } catch (error) {
            console.error(error)
        } finally {
            setAdding(false)
        }

    }

    const updateTasks = async (id: string, updatedFields: Partial<Task>) => {
        try {
            const user = await checkUser();

            const { error/*, data*/ } = await supabase
                .from("tasks")
                .update(updatedFields)
                .eq("user_id", user!.id)
                .eq("id", id);
            if (error) {
                throw error;
            }

            setTasks(tasks.filter((task) => task.id !== id));
        } catch (error: any) {
            alert(error.error_description || error.message);
        }
    };

    const deleteTask = async (id: string) => {
        try {
            const user = await checkUser();

            const { error/*, data*/ } = await supabase
                .from("tasks")
                .delete()
                .eq("user_id", user!.id)
                .eq("id", id);

            if (error) {
                throw error;
            }

            setTasks(tasks.filter((task) => task.id !== id));
        } catch (error: any) {
            alert(error.error_description || error.message);
        }
    };

    return (
        <TaskContext.Provider value={{ tasks, checkUser, getTasks, createTask, updateTasks, deleteTask, adding, loading }}>
            {children}
        </TaskContext.Provider>
    )
}
