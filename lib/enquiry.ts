// Frontend checks only. The backend must check everything again.

export type Enquiry = {
  name: string;
  company: string;
  phone: string;
  email: string;
  subject: string;
  product: string;
  space: string;
  area: string;
  industry: string;
  location: string;
  consent: string;
  message: string;
};

export type Errors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = {
  name: "", company: "", phone: "", email: "", subject: "", product: "", space: "", area: "", industry: "", location: "", consent: "", message: "",
};

export function validate(v: Enquiry, kind: "contact" | "quote" = "contact"): Errors {
  const errors: Errors = {};
  const phone = v.phone.trim();
  const email = v.email.trim();
  const digits = phone.replace(/\D/g, "").length;

  if (v.name.trim().length < 2) errors.name = "Enter your name.";
  if (!phone && !email) {
    errors.phone = "Enter a phone number or an email address.";
    errors.email = "Enter an email address or a phone number.";
  }
  if (phone && (!/^\+?[\d\s()-]+$/.test(phone) || digits < 7 || digits > 15)) {
    errors.phone = "Enter a phone number, for example +965 1234 5678.";
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter an email address, for example name@company.com.";
  if (v.area.trim() && !/^\d+([.,]\d+)?$/.test(v.area.trim())) errors.area = "Enter the area as a number.";
  if (kind === "quote" && !v.company.trim()) errors.company = "Enter your company name.";
  if (!v.consent) errors.consent = "Tick the box so we can reply to you.";
  if (v.message.trim().length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  return errors;
}

export type SubmitResult = "sent" | "failed" | "not-connected";

/** The one place the backend team connects. See docs/forms.md. */
export async function submitEnquiry(kind: "contact" | "quote", values: Enquiry): Promise<SubmitResult> {
  void kind;
  void values;
  return "not-connected";
}
