"use client";
import useLogin from "@/hooks/useLogin";
import GoogleLogo from "./icons/GoogleLogo";
import { useState } from "react";
import { loginWithGoogle } from "@/utils/new/helpers";

const GoogleLogin = () => {
  // const { loginWithGoogle, isLoading } = useLogin();

  const [isLoading, setIsLoading] = useState(false);

  // const handleLoginWithGoogle = async () => {
  //   setIsLoading(true);
  //   try {
  //     await loginWithGoogle();
  //   } catch (error) {
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleLoginWithGoogle = () => {
    window.location.replace("http://localhost:5000/api/v1/auth/google/login");
  };

  return (
    <div className="card-actions w-full">
      <button
        className="btn btn-block btn-primary"
        type="button"
        disabled={isLoading}
        onClick={handleLoginWithGoogle}
      >
        {isLoading ? (
          <span className="loading loading-spinner loading-sm"></span>
        ) : (
          <div className="flex items-center">
            <GoogleLogo />
            Google
          </div>
        )}
      </button>
    </div>
  );
};

export default GoogleLogin;
