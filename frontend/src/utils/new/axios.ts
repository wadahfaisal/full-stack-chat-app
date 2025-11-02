"use server";
import axios from "axios";
import { cookies } from "next/headers";

const customFetch = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1`,
  // headers: { Cookie: cookies().toString() },
});

customFetch.defaults.withCredentials = true;

export default customFetch;
