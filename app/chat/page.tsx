import type { Metadata } from "next";
import { ChatRoom } from "@/components/ChatRoom";

export const metadata: Metadata = {
  title: "Ruang Bercerita",
  description: "Ruang bercerita anonim bersama Kawan Teduh di Rumah Teduh.",
};

export default function ChatPage() {
  return <ChatRoom />;
}
