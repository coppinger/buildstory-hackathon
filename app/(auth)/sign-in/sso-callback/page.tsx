"use client";

import { AuthenticateWithRedirectCallback, ClerkLoaded } from "@clerk/nextjs";

export default function SSOCallbackPage() {
  return (
    <ClerkLoaded>
      <AuthenticateWithRedirectCallback
        signInForceRedirectUrl="/dashboard"
        signUpForceRedirectUrl="/hackathon"
      />
    </ClerkLoaded>
  );
}
