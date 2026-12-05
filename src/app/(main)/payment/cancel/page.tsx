import { Suspense } from "react";
import type { Metadata } from "next";

import { PaymentCancelled } from "@/components/payment/payment-status";

export const metadata: Metadata = { title: "Payment cancelled" };

export default function PaymentCancelPage() {
  return (
    <Suspense>
      <PaymentCancelled />
    </Suspense>
  );
}
