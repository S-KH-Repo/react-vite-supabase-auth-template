// client/src/pages/Dashboard.tsx
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/providers/useAuth";
import { Button } from "@/components/ui/button";

const Dashboard = () => {
  const { user } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        console.log(error.message);
      }
    } finally {
      setLoggingOut(false);
    }
  };

  if (!user) return null; // unreachable, but satisfies TS

  return (
    <>
      <p>{user.email ?? "No email"}</p>

      <Button
        onClick={handleLogout}
        className="cursor-pointer"
        disabled={loggingOut}
      >
        Sign out
      </Button>
    </>
  );
};

export default Dashboard;
