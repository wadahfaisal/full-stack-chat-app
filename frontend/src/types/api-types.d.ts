interface RecentChat {
  id: string;
  email: string;
  name: string;
  image: string;
  lastMessage: null | {
    id: string;
    senderId: string;
    text: string;
    timestamp: number;
  };
}
