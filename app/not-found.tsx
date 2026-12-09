import { StatusPage } from "@/components/shared/status-page";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return <StatusPage kind="notFound" />;
}
