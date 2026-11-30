import { initialTickets } from "@/modules/dashboard/schema";
import type { InboxConversation } from "../schema";

const threads = [
  [
    { author: "Jamie Lee", initials: "JL", content: "Hi, I’m trying to update the billing card on our account, but the save button keeps spinning and nothing changes.", time: "10:18 AM", fromAgent: false },
    { author: "Sarah Chen", initials: "SC", content: "Sorry about that, Jamie. I can help. Are you seeing any message after the spinner stops?", time: "10:21 AM", fromAgent: true },
    { author: "Jamie Lee", initials: "JL", content: "No error message. I’ve tried twice in Chrome and once on my phone.", time: "10:24 AM", fromAgent: false },
  ],
  [
    { author: "Alex Morgan", initials: "AM", content: "We’re looking at the team plan for our growing clinic. Can you clarify how many seats are included?", time: "9:56 AM", fromAgent: false },
    { author: "Avery Mitchell", initials: "AM", content: "The team plan includes 10 seats, and you can add more at any time. I can also walk you through the options.", time: "10:02 AM", fromAgent: true },
  ],
  [
    { author: "Sam Kim", initials: "SK", content: "Is there a way to export our monthly report as a spreadsheet?", time: "9:42 AM", fromAgent: false },
    { author: "Sarah Chen", initials: "SC", content: "Absolutely. Open Reports, choose the month, then select Export CSV in the top-right menu.", time: "9:48 AM", fromAgent: true },
  ],
  [
    { author: "Drew Parker", initials: "DP", content: "Our integration stopped syncing about an hour ago. The dashboard still shows yesterday’s data.", time: "9:11 AM", fromAgent: false },
    { author: "Drew Parker", initials: "DP", content: "I’ve reconnected it, but the sync status is still showing an error.", time: "9:15 AM", fromAgent: false },
  ],
];

const previews = [
  "No error message. I’ve tried twice in Chrome and once on my phone.",
  "The team plan includes 10 seats, and you can add more at any time.",
  "Is there a way to export our monthly report as a spreadsheet?",
  "I’ve reconnected it, but the sync status is still showing an error.",
];

export const initialConversations: InboxConversation[] = initialTickets.map((ticket, index) => ({
  ...ticket,
  preview: previews[index],
  channel: index === 1 ? "Chat" : "Email",
  unread: index === 0 || index === 3,
  resolved: false,
  messages: threads[index].map((message, messageIndex) => ({
    ...message,
    id: `${ticket.id}-${messageIndex}`,
  })),
}));
