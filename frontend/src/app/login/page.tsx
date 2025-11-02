"use client";
import { GoogleLogin, GoogleLogo, LoginForm, RegisterForm } from "@/components";
import useLogin from "@/hooks/useLogin";
import logo from "../../logo/logo.svg";
import Image from "next/image";
import ServerLoginForm from "@/components/ServerLoginForm";
import { useState } from "react";

export default function LoginPage() {
  // const { loginWithGoogle, isLoading } = useLogin();
  const [isLoginForm, setIsLoginForm] = useState(true);

  return (
    <main className="flex min-h-screen items-center justify-center bg-base-300">
      <div className="card bg-base-100 w-96 shadow-xl">
        <figure className="px-10 pt-10">
          <Image src={logo} width={80} alt="logo" />
        </figure>
        <div className="card-body items-center text-center justify-evenly gap-0">
          <h2 className="card-title mb-4">
            {isLoginForm ? "Sign in to your account" : "Register a new account"}
          </h2>
          {/* <LoginForm /> */}
          {isLoginForm ? <ServerLoginForm /> : <RegisterForm />}

          <div className="">
            {isLoginForm ? (
              <div className="text-sm p-0 m-0">
                Don't have an account?{" "}
                <button
                  type="button"
                  className="btn btn-ghost p-0 hover:bg-transparent"
                  onClick={() => setIsLoginForm(false)}
                >
                  Register
                </button>
                .
              </div>
            ) : (
              <div className="text-sm p-0 m-0">
                Already have an account?{" "}
                <button
                  type="button"
                  className="btn btn-ghost p-0 hover:bg-transparent"
                  onClick={() => setIsLoginForm(true)}
                >
                  Login
                </button>
                .
              </div>
            )}
          </div>

          <GoogleLogin />
        </div>
      </div>
    </main>
  );
}
