// Sample conversations for the demo inbox. Nothing here is real customer data.

export type Channel = "call" | "whatsapp";
export type Status = "needs" | "open" | "done";

export type Message =
  | { from: "customer" | "vegham" | "you"; text: string; time: string; remembered?: string; note?: string }
  | { from: "event"; text: string; time: string };

export type Conversation = {
  id: string;
  name: string;
  initial: string;
  channel: Channel;
  contact: string;
  time: string;
  preview: string;
  status: Status;
  group: "today" | "earlier";
  tag?: string;
  /** Why Vegham handed this one to you. */
  handover?: string;
  /** Vegham could not answer: offer to teach it. */
  gap?: string;
  call?: { length: string; summary: string; outcome?: string };
  messages: Message[];
  suggested?: string;
  replyWindow?: string;
  knew: string[];
  learned: string[];
  profile?: string;
};

export const CONVERSATIONS: Conversation[] = [
  {
    id: "maya",
    name: "Maya Ortiz",
    initial: "M",
    channel: "whatsapp",
    contact: "WhatsApp · +1 415 555 0177",
    time: "12m",
    preview: "Asked for a price not in your list",
    status: "needs",
    group: "today",
    tag: "Regular · 2 years",
    handover: "A price for 2 people × 4 sessions isn’t in your list. Vegham told Maya someone will reply.",
    messages: [
      { from: "customer", text: "Hi! Can I come Friday evening instead of Saturday this week?", time: "5:51 PM" },
      { from: "vegham", text: "Hi Maya! Sure, Friday 6 PM with Paula like usual?", time: "5:51 PM", remembered: "Friday 6 PM with Paula like usual" },
      { from: "customer", text: "Yes. Also my sister wants to join. How much for two of us, 4 sessions each?", time: "5:53 PM" },
      { from: "vegham", text: "Let me check that price with the team. Someone will reply in a few minutes.", time: "5:53 PM" },
    ],
    suggested: "For two people, 4 sessions each, it’s $280. As you’ve been coming for 2 years, we can do $250. Shall I book Friday 6 PM for both?",
    replyWindow: "23 h left to reply free on WhatsApp",
    knew: ["Comes every Saturday 11 AM, with Paula", "Has a 10-visit pack · 4 left", "Prefers WhatsApp, never calls", "Customer since Nov 2024 · 38 visits"],
    learned: ["Wants Friday 6 PM this week only", "Her sister may join (new person)", "Asked for a 2-person price"],
  },
  {
    id: "okafor",
    name: "P. Okafor",
    initial: "P",
    channel: "call",
    contact: "Call · +1 415 555 0132",
    time: "25m",
    preview: "Wants a call back about a refund",
    status: "needs",
    group: "today",
    tag: "3 visits",
    handover: "Unhappy with the last visit and asked for a refund. Vegham promised a call back today.",
    call: {
      length: "1:52",
      summary: "Called about Tuesday’s visit: the room was cold and the session started 15 minutes late. Asked for a refund. Vegham apologised, didn’t promise money, and said the owner will call back today.",
    },
    messages: [
      { from: "customer", text: "Hi, I was there on Tuesday and honestly it wasn’t great. The room was cold and we started late.", time: "5:30 PM" },
      { from: "vegham", text: "I’m really sorry to hear that. Thank you for telling us. Would you like the owner to call you back today?", time: "5:30 PM" },
      { from: "customer", text: "Yes. I’d like a refund for that one.", time: "5:31 PM" },
      { from: "vegham", text: "I’ve passed that on. Vinay will call you back today, before 7 PM.", time: "5:31 PM", note: "Hand-over · promised a call back" },
    ],
    knew: ["3 visits since March", "Prefers calls", "Usually books Tuesday evenings"],
    learned: ["Unhappy with Tuesday’s visit: cold room, late start", "Wants a refund for that visit", "Promised a call back today"],
  },
  {
    id: "ryan",
    name: "Ryan Mitchell",
    initial: "R",
    channel: "call",
    contact: "Call · +1 415 ••• ••21",
    time: "6:12 PM",
    preview: "Booked Sat 10 AM group session",
    status: "open",
    group: "today",
    tag: "Returning · 6 months",
    call: {
      length: "0:41",
      summary: "Came back about the weekend group sessions he asked about in May. The group is now 5 people. Vegham booked Saturday 10 AM for 5 ($175) and sent the details on WhatsApp.",
      outcome: "Booked",
    },
    messages: [
      { from: "vegham", text: "Hi Ryan, good to hear from you again! Last time, back in May, you were asking about our weekend group sessions. Still thinking about those?", time: "0:01", remembered: "Last time, back in May, you were asking about our weekend group sessions" },
      { from: "customer", text: "Yeah, actually yes. Now we are 5 people. Is Saturday morning possible?", time: "0:07" },
      { from: "vegham", text: "Yes, Saturday 10 AM has room for 5. It’s $35 per person, so $175. Should I send the details on WhatsApp like last time?", time: "0:12", remembered: "Should I send the details on WhatsApp like last time?" },
      { from: "customer", text: "Yes please. Book it.", time: "0:21" },
      { from: "vegham", text: "Done. Saturday 10 AM for 5, under Ryan. The details are on their way.", time: "0:24" },
    ],
    knew: ["Speaks Spanish and English", "Asked about weekend group sessions · “will think about it” · 14 May", "Prefers details on WhatsApp", "Group of 3 then"],
    learned: ["Group is now 5 people (was 3)", "Booked Sat 15 Nov, 10 AM group session", "Open loop closed: group sessions"],
    profile: "/app/people/ryan-mitchell/",
  },
  {
    id: "sofia",
    name: "Sofia Martins",
    initial: "S",
    channel: "whatsapp",
    contact: "WhatsApp · +1 415 555 0148",
    time: "5:40 PM",
    preview: "Moved her visit to Friday",
    status: "open",
    group: "today",
    tag: "Regular",
    messages: [
      { from: "customer", text: "Hi, can I move tomorrow’s visit to Friday? Same time.", time: "5:38 PM" },
      { from: "vegham", text: "Of course, Sofia. You’re now booked for Friday at 9 AM, your usual early slot. See you then!", time: "5:38 PM", remembered: "your usual early slot" },
      { from: "customer", text: "Perfect, thank you!", time: "5:40 PM" },
    ],
    knew: ["Likes early slots", "Pays by card", "18 visits"],
    learned: ["Moved this week’s visit to Friday 9 AM"],
  },
  {
    id: "missed",
    name: "+1 628 ••• ••88",
    initial: "+",
    channel: "call",
    contact: "Missed call · texted back on WhatsApp",
    time: "3:10 PM",
    preview: "Missed · texted back in 6 sec",
    status: "open",
    group: "today",
    tag: "New",
    messages: [
      { from: "event", text: "Missed call while you were busy · Vegham texted back in 6 seconds", time: "3:10 PM" },
      { from: "vegham", text: "Sorry we missed your call! This is Nila & Co. How can we help?", time: "3:10 PM" },
      { from: "customer", text: "Do you have anything Saturday morning?", time: "3:14 PM" },
      { from: "vegham", text: "Yes, 9 AM and 11 AM are free. Would you like one of them?", time: "3:14 PM" },
    ],
    knew: [],
    learned: ["New caller", "Interested in Saturday morning"],
  },
  {
    id: "anna",
    name: "Anna Rossi",
    initial: "A",
    channel: "whatsapp",
    contact: "WhatsApp · +1 415 555 0163",
    time: "1:22 PM",
    preview: "Asked about prices · sent the list",
    status: "open",
    group: "today",
    tag: "New",
    messages: [
      { from: "customer", text: "Hello, what are your prices?", time: "1:21 PM" },
      { from: "vegham", text: "Hi Anna! A single session is $35, a 10-visit pack is $300, and group sessions are $35 per person. Would you like to book a first visit?", time: "1:21 PM" },
      { from: "customer", text: "Thanks, I’ll think about it and decide by Monday.", time: "1:22 PM" },
    ],
    knew: [],
    learned: ["First contact · asked about prices", "Will decide by Monday · follow-up set"],
  },
  {
    id: "kofi",
    name: "Kofi Mensah",
    initial: "K",
    channel: "whatsapp",
    contact: "WhatsApp · +1 415 555 0190",
    time: "12:05 PM",
    preview: "Parking for vans? · couldn’t answer",
    status: "open",
    group: "today",
    gap: "Vegham didn’t know if there is parking for vans. Teach it once and it will answer next time.",
    messages: [
      { from: "customer", text: "Do you have parking for vans? Ours is quite tall.", time: "12:04 PM" },
      { from: "vegham", text: "Good question. I’m not sure about vans, so I’ve asked the team and someone will get back to you shortly.", time: "12:05 PM" },
    ],
    knew: ["2 visits"],
    learned: ["Drives a tall van"],
  },
  {
    id: "diana",
    name: "Diana Cole",
    initial: "D",
    channel: "call",
    contact: "Call · +1 415 555 0121",
    time: "Yesterday",
    preview: "Confirmed tomorrow’s visit",
    status: "open",
    group: "earlier",
    tag: "Regular",
    call: { length: "0:28", summary: "Called to confirm tomorrow’s visit and asked for the ground-floor room for her mother. Vegham confirmed both.", outcome: "Confirmed" },
    messages: [
      { from: "customer", text: "Hi, just confirming tomorrow at 4. Can we have the ground-floor room again? It’s for my mother.", time: "0:02" },
      { from: "vegham", text: "Yes, Diana, you’re confirmed for 4 PM tomorrow, and I’ve kept the ground-floor room for you, like last time.", time: "0:09", remembered: "like last time" },
    ],
    knew: ["Brings her mother", "Needs the ground-floor room"],
    learned: ["Confirmed tomorrow, 4 PM"],
  },
];
