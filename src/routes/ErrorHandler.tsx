import type { ErrorComponentProps } from "@tanstack/react-router";

export default function ErrorHandler({ error }: ErrorComponentProps) {
  return (
    <div>
      <h1>We got an error :-(</h1>
      <pre>
        {error.name}: {error.message}
      </pre>
    </div>
  );
}
