import { fetchRedis } from "./redis";

export const getFriendListByIds = async (userId: string) => {
  const friendIds = (await fetchRedis(
    "smembers",
    `user:${userId}:friends`
  )) as string[];

  const friendsDetails = await Promise.all(
    friendIds.map(async (friendId) => {
      const friendDetail = JSON.parse(
        await fetchRedis("get", `user:${friendId}`)
      ) as User;
      return friendDetail;
    })
  );

  return friendsDetails;
};
