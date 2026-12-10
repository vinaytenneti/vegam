import type { Metadata } from "next";
import Inbox from "@/components/app/inbox/Inbox";

export const metadata: Metadata = { title: "Conversations · Vegham" };

// Hand-written (not ported from the design boards) so the page works: see components/app/inbox.
export default function Page() {
  return <Inbox />;
}
