import { Suspense } from "react";
import type { Metadata } from "next";

import { PaymentSuccess } from "@/components/payment/payment-status";

export const metadata: Metadata = { title: "Payment status" };

export default function PaymentSuccessPage() {
  return (
    <Suspense>
      <PaymentSuccess />
    </Suspense>
  );
}
