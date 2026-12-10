import type { Metadata } from "next";
import Inbox from "@/components/app/inbox/Inbox";

export const metadata: Metadata = { title: "Conversations · Vegham" };

export default function Page() {
  return <Inbox initial="maya" />;
}
