// client/src/pages/Dashboard.tsx
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/providers/useAuth";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";

const Dashboard = () => {
  const { user, loading } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.log(error.message);
      setLoggingOut(false);
    }
  };

  if (loading === true) return <p>Loading...</p>;
  if (!user) return <Navigate to="/auth/login" replace />;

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
