import React from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const loginPage = () => {
  return (
    <main className="h-screen w-full flex items-center justify-center">
      <section className="h-3/5 w-2/7 border rounded-md border-gray-300 flex flex-col items-center py-20 px-7 gap-15">
        <h1 className="text-2xl m-2">Sign in</h1>

        <form className="h-5/10 w-full flex flex-col justify-center">
          <div className="flex flex-col ">
            <Label className="flex flex-col">
              Email
              <Input type="email" name="email" required />
            </Label>

            <Label className="flex flex-col my-2">
              Password
              <Input type="password" name="password" required />
            </Label>
          </div>

          <Button type="submit" className="w-3/10 my-5 self-end">
            Sign in
          </Button>
        </form>
      </section>
    </main>
  );
};

export default loginPage;
