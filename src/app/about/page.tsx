import React from "react";
import { Metadata } from "next";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Al-Muntazir Technical Training & Trade Center, Kot Addu. Founded and supervised by Haji Imdad Hussain. Government Licence H.213918-6, Trade Mark No. 909294.",
};

export default function AboutPage() {
  return <AboutContent />;
}
