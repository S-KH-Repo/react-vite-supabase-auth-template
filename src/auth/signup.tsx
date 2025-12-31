// client/src/auth/Signup.tsx
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const SignupPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const [loading, setLoading] = useState();
  // const [error, setError] = useState();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await supabase.auth.signUp({
      email,
      password,
    });
  };

  return (
    <main className="h-screen w-full flex items-center justify-center">
      <section className="h-3/5 w-2/7 border rounded-md border-gray-300 flex flex-col items-center py-20 px-10 gap-15">
        <h1 className="text-2xl m-2">Sign up</h1>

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

          <div className="mt-auto flex justify-between">
            <p className="mt-auto mb-2 mx-1">
              <Link to="/auth/login" className="text-blue-500 text-sm">
                Login
              </Link>
            </p>

            <Button type="submit" className="w-3/10 cursor-pointer">
              Sign up
            </Button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default SignupPage;
