import { ClerkProvider } from "@clerk/clerk-react";
import App from "./email_app";

export default function ClerkRoot() {
  return (
    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
  );
}
