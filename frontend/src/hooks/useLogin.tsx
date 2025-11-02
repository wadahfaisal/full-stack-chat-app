"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function useLogin() {
  const [isLoading, setIsLoading] = useState(false);

  const loginWithGoogle = async () => {
    setIsLoading(true);
    try {
      await signIn("google");
    } catch (error) {
      console.log("login error: ", error);
      toast.error("something went wrong");
    } finally {
      setIsLoading(false);
    }
  };
  const loginWithGithub = async () => {
    setIsLoading(true);
    try {
      await signIn("github");
    } catch (error) {
      console.log("login error: ", error);
      toast.error("something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return { loginWithGoogle, loginWithGithub, isLoading };
}
