"use client";
import { signIn } from "@/service/signIn.service";
import { Box, Button, Card, CircularProgress, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/context/admin.context";

const SignIn = () => {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({
    username: "",
    password: "",
  });

  const router = useRouter();
  const { refreshAdmin, isLoggedIn } = useAdmin();

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/dashboard");
    }
  }, [isLoggedIn, router]);

  return (
    <Box className="flex justify-center text-center items-center min-h-screen">
      <Card className="p-10 w-[40%] flex flex-col gap-2">
        <Box>
          <h1 className="text-4xl text-[#222] font-bold">
            Welcome back, Admin
          </h1>
          <p className="text-lg text-gray-700">
            Sign in to access the KnowMigo administrative console and peer
            governance logs.
          </p>
        </Box>
        <TextField
          label="Username"
          type="text"
          required={true}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          placeholder="Enter your username"
        />
        <TextField
          label="Password"
          type="password"
          required={true}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="Enter your student password"
        />

        <Button
          variant="contained"
          disabled={loading}
          sx={{ textTransform: "none", fontSize: 20 }}
          onClick={async () => {
            const success = await signIn({ user, setLoading });

            if (success) {
              await refreshAdmin();
              router.replace("/dashboard");
            }
          }}
        >
          {loading ? (
            <Box className="flex items-center justify-center gap-2">
              <CircularProgress size={24} />
              <span>Signing in...</span>
            </Box>
          ) : (
            "Sign In to learning space"
          )}
        </Button>
      </Card>
    </Box>
  );
};

export default SignIn;
