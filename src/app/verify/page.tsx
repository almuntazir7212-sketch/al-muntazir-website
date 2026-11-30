import React from "react";
import { Metadata } from "next";
import VerifyClient from "./VerifyClient";

export const metadata: Metadata = {
  title: "Verify Certificate | Al-Muntazir Technical Training & Trade Center",
  description:
    "Official digital verification portal of Al-Muntazir Technical Training & Trade Center, Kot Addu. Authenticate student technical trade diplomas and certifications.",
};

export default function VerifyPortalPage() {
  return <VerifyClient />;
}
