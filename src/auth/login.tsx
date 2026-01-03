// client/src/auth/Login.tsx
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setErrorMessage("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setErrorMessage(error.message);
      } else {
        const from = location.state?.from?.pathname || "/dashboard";
        navigate(from, { replace: true });
      }
    } catch {
      setErrorMessage("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="h-screen w-full flex items-center justify-center">
      <section className="h-3/5 w-2/7 border rounded-md border-gray-300 flex flex-col items-center py-20 px-10 gap-15">
        <h1 className="text-2xl m-2">Sign in</h1>

        <form
          className="h-8/10 w-full flex flex-col justify-center"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col gap-1">
            <Label className="flex flex-col self-start mx-0.5">Email</Label>
            <Input
              type="email"
              value={email}
              name="email"
              onChange={(e) => setEmail(e.target.value)}
              className="mb-4"
              required
            />

            <Label className="flex flex-col self-start mx-0.5 mt-4">
              Password
            </Label>
            <Input
              type="password"
              value={password}
              name="password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="w-full flex justify-between items-center my-4">
            <Link to="/auth/forgot" className="text-blue-500 text-sm mx-1">
              Forgot password?
            </Link>
            <p
              className={`text-red-700 text-xs mx-2 ${
                errorMessage ? "visible" : "invisible"
              }`}
            >
              {errorMessage || ""}
            </p>
          </div>

          <div className="mt-auto flex justify-between">
            <p className="mt-auto mb-2 mx-1">
              <Link to="/auth/signup" className="text-blue-500 text-sm">
                Create account
              </Link>
            </p>

            <Button
              type="submit"
              disabled={loading}
              className="w-3/10 cursor-pointer"
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default LoginPage;
