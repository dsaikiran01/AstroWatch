"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Container, Typography, Alert, Stack } from "@mui/material";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import Loading from '@/components/loading';

export default function SignupPage() {
  const [supabaseClient, setSupabaseClient] = useState<SupabaseClient | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setSupabaseClient(createClient());
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Failed to initialize auth";
      setError(msg);
    }
  }, []);

  const redirectTo = useMemo(
    () => (typeof window !== "undefined" ? `${window.location.origin}/home` : undefined),
    []
  );

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Stack spacing={3}>
        <Typography variant="h4" component="h1">
          Create your account
        </Typography>
        {error && <Alert severity="error">{error}</Alert>}
        {supabaseClient ? (
          <Auth
            supabaseClient={supabaseClient}
            providers={["google", "github"]}
            onlyThirdPartyProviders // prop only works when view="sign_in", not view="sign_up"; gives email and password signup options which we aren't using
            redirectTo={redirectTo}
            appearance={{ theme: ThemeSupa }}
            view="sign_up"
          />
        ) : (
          <Loading />
        )}
      </Stack>
    </Container>
  );
}


