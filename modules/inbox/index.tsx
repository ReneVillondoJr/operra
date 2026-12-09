import InboxContent from "./components/inbox-content";
import type { InboxFilter } from "./schema";

export default function InboxModule({ initialFilter = "all" }: { initialFilter?: InboxFilter }) {
  return <InboxContent key={initialFilter} initialFilter={initialFilter} />;
}
