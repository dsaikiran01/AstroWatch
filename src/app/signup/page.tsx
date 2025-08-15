"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Container, Typography, Alert, Stack } from "@mui/material";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import Loading from '@/components/loading';
import CanvasBackground from '@/app/components/CanvasBackground';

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

  const customAppearance = {
    theme: ThemeSupa,
    variables: {
      default: {
        colors: {
          brand: '#2563EB',           // primary blue button bg
          brandAccent: '#1E40AF',     // hover color
          brandHover: '#1E40AF',
          brandPressed: '#1E3A8A',
          inputBorder: '#374151',
          inputBackground: '#1F2937',
          inputText: '#D1D5DB',
          buttonText: '#FFFFFF',
          anchorTextColor: '#3B82F6',
        },
        borderRadius: '0.5rem',
      },
    },
    style: {
      button: {
        padding: '14px 28px',
        fontWeight: '700',
        fontSize: '1.1rem',
        boxShadow: '0 4px 14px rgb(37 99 235 / 0.7)',
        borderRadius: '8px'
      },
    },
  };


  return (
    <div className="relative min-h-screen bg-neutral-900">
      {/* Canvas background, absolutely positioned */}
      <CanvasBackground />

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content container, relative z-index to be above canvas */}
      <Container maxWidth="sm" sx={{ py: 8 }} className="relative z-10">
        <Stack spacing={3}>
          <Typography variant="h4" component="h1" color="white">
            Create your account
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          {supabaseClient ? (
            <Auth
              supabaseClient={supabaseClient}
              providers={["google", "github"]}
              onlyThirdPartyProviders // This is removes signup text from tiles but needed
              redirectTo={redirectTo}
              appearance={customAppearance}
              view="sign_up"
            />

          ) : (
            <Loading />
          )}
        </Stack>
      </Container>
    </div>
  );
}


