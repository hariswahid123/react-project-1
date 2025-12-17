import { useState } from "react";

export default function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  function handleSignup() {
    if (!email || !password) {
      setMessage("Please fill all fields");
      return;
    }

    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    setMessage("Signup successful. Now sign in.");
    setEmail("");
    setPassword("");
    setIsLogin(true);
  }

  function handleLogin() {
    const savedEmail = localStorage.getItem("email");
    const savedPassword = localStorage.getItem("password");

    if (!savedEmail || !savedPassword) {
      setMessage("No account found. Please sign up first.");
      return;
    }

    if (email === savedEmail && password === savedPassword) {
      setMessage("Sign in successfully");
      localStorage.setItem("user", email);
      setUser(email);
      setEmail("");
      setPassword("");
    } else {
      setMessage("Wrong email or password");
    }
  }

  function handleLogout() {
    localStorage.removeItem("user");
    setUser(null);
    setMessage("");
  }

  if (user) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded shadow text-center w-80">
          <h1 className="text-xl mb-4">Welcome {user}</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded w-full"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h1 className="text-xl mb-4 text-center">
          {isLogin ? "Sign In" : "Sign Up"}
        </h1>

        {message && (
          <p className="text-sm text-center mb-3 text-blue-600">{message}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 mb-3 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 mb-3 rounded"
        />

        {isLogin ? (
          <button
            onClick={handleLogin}
            className="w-full bg-blue-500 text-white py-2 rounded"
          >
            Sign In
          </button>
        ) : (
          <button
            onClick={handleSignup}
            className="w-full bg-green-500 text-white py-2 rounded"
          >
            Sign Up
          </button>
        )}

        <p className="text-sm text-center mt-4">
          {isLogin ? "No account?" : "Already have account?"}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
            className="text-blue-500 ml-1"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
}
