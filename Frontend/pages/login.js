import { useState } from "react";
import { useRouter } from "next/router";

export default function Login(){
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = (e)=>{
        e.preventDefault();
        if(username==='admin' && password==='admin123'){
            localStorage.setItem('isLoggedIn', 'true');
            router.push("/dashboard");
        }
        else{
            setError('Invalid credentials');
        }
    };

    return(
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700">
            <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-xl p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-950">Admin Login</h2>
                <form onSubmit={handleLogin} className="w-full space-y-4">
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <input
                    type="text"
                    placeholder="Username"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black"
                    value={username}
                    onChange={(e)=> setUsername(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black"
                    value={password}
                    onChange={(e)=> setPassword(e.target.value)}
                />
                <button type="Submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold transition hover:bg-indigo-700">
                    Login
                </button>
            </form>
            </div>
        </div>
    );
}

