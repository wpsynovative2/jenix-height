"use client";

import type { ComponentProps } from "react";

import { useEnquiry, type EnquiryRequest } from "@/components/enquiry/enquiry-provider";

type Props = Omit<ComponentProps<"button">, "onClick" | "type"> & EnquiryRequest;

/** A button that opens the enquiry form; usable from server components. */
export function EnquiryButton({ intent, source, configuration, context, children, ...rest }: Props) {
  const open = useEnquiry();
  return (
    <button type="button" onClick={() => open({ intent, source, configuration, context })} {...rest}>
      {children}
    </button>
  );
}
