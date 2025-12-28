import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import EmailOtp from "./email_otp.jsx";

export default function App() {
  return (
    <>
      <SignedOut>
        <EmailOtp />
      </SignedOut>

      <SignedIn>
        <h2>Authenticated ✅</h2>
        <UserButton />
      </SignedIn>
    </>
  );
}

