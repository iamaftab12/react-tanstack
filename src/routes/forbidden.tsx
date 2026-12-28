import { createFileRoute } from "@tanstack/react-router";

import Forbidden from "../app/pages/Forbidden";

export const Route = createFileRoute("/forbidden")({
  component: Forbidden,
});
