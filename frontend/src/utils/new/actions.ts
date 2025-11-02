"use server";
import customFetch from "@/utils/new/axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { revalidatePath } from "next/cache";
import { AxiosError } from "axios";
import { LoginState } from "@/components/ServerLoginForm";
import { z, ZodError } from "zod";

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData extends LoginData {
  name: string;
  image: File;
}

// export const loginUser = async (formData: FormData) => {
export const loginUser = async (loginData: LoginData) => {
  // const email = formData.get("email") as string;
  // const password = formData.get("password") as string;

  try {
    const res = await customFetch.post("/auth/login", loginData);

    const setCookieHeader = res.headers["set-cookie"];

    if (setCookieHeader) {
      const token = setCookieHeader[0].split(";")[0].split("=")[1];
      cookies().set({
        name: "token",
        value: token,
        // secure: true,
        httpOnly: true,
        expires: new Date(jwtDecode(token).exp! * 1000),
      });
    }
  } catch (error) {
    if (error instanceof AxiosError) {
      throw Error(error.response?.data.message);
    }
  }
  redirect("/dashboard");
};

export const RegisterUser = async (formData: FormData) => {
  const registerData = {
    email: formData.get("email") as string,
    name: formData.get("name") as string,
    password: formData.get("password") as string,
    image: formData.get("image") as File,
  };

  try {
    const res = await customFetch.post("/auth/register", formData);

    const setCookieHeader = res.headers["set-cookie"];

    if (setCookieHeader) {
      const token = setCookieHeader[0].split(";")[0].split("=")[1];
      cookies().set({
        name: "token",
        value: token,
        // secure: true,
        httpOnly: true,
        expires: new Date(jwtDecode(token).exp! * 1000),
      });
    }
  } catch (error) {
    if (error instanceof AxiosError) {
      // return error.response?.data?.message;
      throw Error(error.response?.data.message);
    }
  }
  redirect("/dashboard");
};
