interface RecentChat {
  id: string;
  name: string;
  email: string;
  lastMessage: {
    id: string;
    senderId: string;
    text: string;
    timestamp: number;
  };
}
