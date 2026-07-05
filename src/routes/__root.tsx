import { createRootRoute } from "@tanstack/react-router";
import RootLayout from "./RootLayout";
import ErrorHandler from "./ErrorHandler";

export const Route = createRootRoute({
  component: RootLayout,
  errorComponent: ErrorHandler,
});
