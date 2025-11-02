"use server";
import { cookies, headers } from "next/headers";
import customFetch from "./axios";
import { AxiosError } from "axios";
import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode";

const deleteAllCookies = () => {
  const cookieStore = cookies();

  cookieStore.getAll().forEach(({ name }) => {
    cookieStore.set(name, "", { expires: new Date(0), path: "/" });
  });
};

export const getUserStatus = async () => {
  const url = "/auth/status";

  try {
    const res = await customFetch(url, {
      headers: { Cookie: cookies().toString() },
    });

    console.log({ userStatus: res.data });

    return res.data?.user;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getRecentChats = async () => {
  const url = "/chats";
  try {
    const res = await customFetch(url, {
      headers: { Cookie: cookies().toString() },
    });
    if (res.status === 200) {
      return res.data.recentChats as RecentChat[];
    }
  } catch (error) {
    console.log(error);
  }
};

export const getChatPartner = async (chatId: string) => {
  const url = `/chats/${chatId}/partner`;

  try {
    const res = await customFetch.get(url, {
      headers: { Cookie: cookies().toString() },
    });
    return res.data?.chatPartner;
  } catch (error) {
    console.log(error);
  }
};

export const getChatMessages = async (chatId: string) => {
  const url = `/chats/${chatId}/messages`;

  try {
    const res = await customFetch.get(url, {
      headers: { Cookie: cookies().toString() },
    });
    return res.data?.chatMessages;
  } catch (error) {
    console.log(error);
  }
};

export const sendChatMessage = async (messageText: string, chatId: string) => {
  const url = "/chats/message";

  try {
    await customFetch.post(
      url,
      {
        messageText,
        chatId,
      },
      {
        headers: { Cookie: cookies().toString() },
      }
    );
  } catch (error) {
    console.log(error);
  }
};

export const sendRequest = async (email: string) => {
  const url = "/friends/request";

  try {
    const res = await customFetch.post(
      url,
      {
        email,
      },
      {
        headers: { Cookie: cookies().toString() },
      }
    );
    return res.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      const errMsg = error.response?.data.message || "Something went wrong";
      throw new Error(errMsg);
    }
  }
};

export const getIncomingFriendsRequests = async () => {
  const url = "/friends/requests";

  try {
    const res = await customFetch.get(url, {
      headers: { Cookie: cookies().toString() },
    });
    return res.data?.friendsRequests;
  } catch (error) {
    console.log(error);
  }
};

export const acceptFriend = async (requestSenderId: string) => {
  const url = "/friends/accept";

  try {
    const res = await customFetch.post(
      url,
      { userId: requestSenderId },
      {
        headers: { Cookie: cookies().toString() },
      }
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const rejectFriend = async (requestSenderId: string) => {
  const url = "/friends/reject";

  try {
    const res = await customFetch.post(
      url,
      { userId: requestSenderId },
      {
        headers: { Cookie: cookies().toString() },
      }
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const logout = async () => {
  let success = false;
  try {
    const res = await customFetch.post("/auth/logout", null, {
      headers: { Cookie: cookies().toString() },
    });

    if (res.statusText === "OK") {
      success = true;
    }
  } catch (error) {
    if (error instanceof AxiosError) {
      console.log(error.response?.data.message);
    }
  } finally {
    if (success === true) {
      // deleteAllCookies();
      const cookieStore = cookies();
      cookieStore.set("token", "", { expires: new Date(0), path: "/" });
      redirect("/login");
    }
  }
};

export const loginWithGoogle = async () => {
  try {
    const res = await customFetch.get("/auth/google/login");
    // console.log("google login resposne: ", res.data);

    const setCookieHeader = res.headers["set-cookie"];

    if (setCookieHeader) {
      return console.log(setCookieHeader);

      // const token = setCookieHeader[0].split(";")[0].split("=")[1];
      // cookies().set({
      //   name: "token",
      //   value: token,
      //   // secure: true,
      //   httpOnly: true,
      //   expires: new Date(jwtDecode(token).exp! * 1000),
      // });
    }
    console.log({ myCookies: cookies().getAll() });
    redirect("/dashboard");
  } catch (error) {
    console.log("google error: ", error);
  }
};
