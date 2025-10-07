import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "../supabase/client";
import { useNavigate } from "react-router";

export default function Login() {
    
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        try {
            await supabase.auth.signInWithOtp({ email });
        } catch (error) {
            console.error("Error sending email:", error);
        }
    };

    useEffect(() => {
        const checkUser = async () => {
            const { data } = await supabase.auth.getUser();
            if (data.user) {
                navigate('/');
            }
        };

        checkUser();
    }, [navigate])

    return (
        <div className="row p-4">
            <div className="col-md-4 offset-md-4">
                <form onSubmit={handleSubmit} className="card card-body">
                    <label htmlFor="email">Write your email:</label>
                    <input
                        type="email"
                        value={email}
                        name="email"
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-control mb-2"
                        placeholder="youremail@site.com"
                        required
                    />
                    <div className="ms-auto">
                        <button  className="btn btn-primary ">
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
