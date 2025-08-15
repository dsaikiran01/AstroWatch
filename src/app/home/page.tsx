"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button, Container, Stack, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import Loading from '@/components/loading';

export default function HomePage() {
  const [username, setUsername] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if we have a valid session
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error || !session) {
          router.push("/login");
          return;
        }

        // Get user info from the session
        const user = session.user;
        const name = user.user_metadata?.full_name || user.user_metadata?.name || user.email || "User";
        setUsername(name);
        
        // Store JWT in localStorage for future use
        localStorage.setItem("supabase_jwt", session.access_token);
      } catch (err) {
        console.error("Auth error:", err);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [supabase.auth, router]);

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      // Remove JWT from localStorage
      localStorage.removeItem("supabase_jwt");
      router.push("/");
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Loading />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Stack spacing={3}>
        <Typography variant="h4">Hi {username}!</Typography>
        <Button onClick={handleSignOut} variant="outlined">
          Logout
        </Button>
      </Stack>
    </Container>
  );
}
