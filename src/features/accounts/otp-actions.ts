"use server";

import { requestOtp, type RequestOtpResult } from "./otp-service";

export type RequestOtpActionState = RequestOtpResult;

export async function requestOtpAction(identifier: string): Promise<RequestOtpActionState> {
  try {
    return await requestOtp(identifier);
  } catch {
    return { ok: false, error: "FAILED" };
  }
}
