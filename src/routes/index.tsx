import { createFileRoute } from "@tanstack/react-router";
import { Viewer } from "@/components/profile/Viewer";

export const Route = createFileRoute("/")({
  component: Viewer,
});
