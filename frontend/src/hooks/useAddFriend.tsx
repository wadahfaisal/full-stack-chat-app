import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { addFriendValidator } from "@/lib/validators/addFriendValidator";
import { sendRequest } from "@/utils/new/helpers";

type FormData = z.infer<typeof addFriendValidator>;

export default function useAddFriend() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(addFriendValidator),
  });

  const addFriend = async (email: string) => {
    console.log("email: ", email);
    setIsLoading(true);
    try {
      const validatedEmail = addFriendValidator.parse({ email });
      // const validatedEmail = addFriendValidator.safeParse({ email });

      // if (!validatedEmail.success) {
      //   console.log(validatedEmail.error.flatten().fieldErrors);
      // }

      // const res = await axios.post("/api/friends/add", {
      //   email: validatedEmail,
      // });
      await sendRequest(validatedEmail.email);
      // if (data) {
      setIsSuccess(true);
      // }
    } catch (error) {
      if (error instanceof z.ZodError) {
        setError("email", { message: error.message });
        return;
      }
      if (error instanceof AxiosError) {
        // setError("email", { message: error.response?.data });
        setError("email", { message: error.response?.data.message });
        return;
      }
      // setError("email", { message: "Something went wrong" });
      setError("email", {
        message: (error as Error).message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = (data: FormData) => {
    console.log(data);
    addFriend(data.email);
  };

  return {
    handleSubmit: handleSubmit(onSubmit),
    register,
    isSuccess,
    errors,
    isLoading,
  };
}
