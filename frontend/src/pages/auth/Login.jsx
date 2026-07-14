import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";
import { showSuccess, showError } from "../../utils/toast";

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const data = await loginUser({

                email,
                password

            });

            login(

                data.user,

                data.token

            );

            showSuccess(data.message);

            navigate("/dashboard");

        }

        catch (error) {

            showError(

                error.response?.data?.message ||

                "Login Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100">

            <div className="bg-white rounded-2xl shadow-xl p-10 w-[400px]">

                <h1 className="text-3xl font-bold text-[#131D3B] text-center">

                    ATTS

                </h1>

                <p className="text-center text-gray-500 mt-2">

                    Academic Target Tracking System

                </p>

                <form
                    onSubmit={handleLogin}
                    className="mt-8 space-y-5"
                >

                    <input

                        type="email"

                        placeholder="Email"

                        value={email}

                        onChange={(e)=>setEmail(e.target.value)}

                        className="w-full border rounded-lg px-4 py-3"

                        required

                    />

                    <input

                        type="password"

                        placeholder="Password"

                        value={password}

                        onChange={(e)=>setPassword(e.target.value)}

                        className="w-full border rounded-lg px-4 py-3"

                        required

                    />

                    <button

                        type="submit"

                        disabled={loading}

                        className="w-full bg-[#FF4F01] text-white py-3 rounded-lg hover:bg-orange-600 transition"

                    >

                        {

                            loading

                            ?

                            "Signing In..."

                            :

                            "Sign In"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Login;