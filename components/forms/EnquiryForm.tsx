"use client";

import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { FileInput } from "@astryxdesign/core/FileInput";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Selector } from "@astryxdesign/core/Selector";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { allProducts } from "../../content/products";
import { industries } from "../../content/industries";
import { contact } from "../../content/site";
import { emptyEnquiry, submitEnquiry, validate, type Enquiry, type Errors, type SubmitResult } from "../../lib/enquiry";
import styles from "./EnquiryForm.module.css";

const productOptions = [
  ...allProducts.map((p) => ({ value: p.slug, label: p.name })),
  { value: "not-sure", label: "Not sure yet" },
];
const industryOptions = [...industries.map((i) => ({ value: i.slug, label: i.name })), { value: "other", label: "Other" }];
const spaceOptions = ["Warehouse", "Office", "Shop or showroom", "Archive", "Other"];

export function EnquiryForm({ kind }: { kind: "contact" | "quote" }) {
  const router = useRouter();
  const wanted = useSearchParams().get("product") ?? "";
  const [layout, setLayout] = useState<File | null>(null);
  const [values, setValues] = useState<Enquiry>({
    ...emptyEnquiry,
    product: productOptions.some((o) => o.value === wanted) ? wanted : "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [isSending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function change(key: keyof Enquiry, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    setResult(null);
    // once a field shows an error, re-check it as the visitor types
    if (errors[key]) setErrors({ ...errors, [key]: validate(next, kind)[key] });
  }

  const status = (key: keyof Enquiry) =>
    errors[key] ? { type: "error" as const, message: errors[key] } : undefined;

  /** Everything a text field needs: its value, its change handler and its error. */
  const text = (key: keyof Enquiry) => ({
    htmlName: key,
    size: "lg" as const,
    value: values[key],
    status: status(key),
    onChange: (value: string) => change(key, value),
  });

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (isSending) return;
    const found = validate(values, kind);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSending(true);
    try {
      const sent = await submitEnquiry(kind, values);
      // The thank-you page is only for a message that was really accepted.
      if (sent === "sent") router.push("/thank-you");
      else setResult(sent);
    } catch {
      setResult("failed");
    } finally {
      setSending(false);
    }
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className={styles.form}>
      <TextInput label="Name" isRequired autoComplete="name" {...text("name")} />
      <TextInput label="Company" isRequired={kind === "quote"} autoComplete="organization" {...text("company")} />
      <TextInput label="Phone" type="tel" autoComplete="tel" description="Phone or email is required." {...text("phone")} />
      <TextInput label="Email" type="email" autoComplete="email" {...text("email")} />
      {kind === "contact" ? (
        <div className={styles.wide}>
          <TextInput label="Subject" {...text("subject")} />
        </div>
      ) : (
        <>
          <Selector
            size="lg"
            label="Product of interest"
            options={productOptions}
            value={values.product || undefined}
            onChange={(value: string) => change("product", value)}
          />
          <Selector
            size="lg"
            label="Industry"
            options={industryOptions}
            value={values.industry || undefined}
            onChange={(value: string) => change("industry", value)}
          />
          <Selector
            size="lg"
            label="Type of space"
            options={spaceOptions}
            value={values.space || undefined}
            onChange={(value: string) => change("space", value)}
          />
          <TextInput label="Approximate area in square metres" {...text("area")} />
          <TextInput label="Project location" {...text("location")} />
          <div className={styles.wide}>
            <FileInput label="Attach your floor layout" isOptional accept=".pdf,.jpg,.jpeg,.png,.dwg" maxSize={10 * 1024 * 1024} value={layout} onChange={(files) => setLayout(Array.isArray(files) ? files[0] ?? null : files)} />
          </div>
        </>
      )}
      <div className={styles.wide}>
        <TextArea label="Message" isRequired rows={5} {...text("message")} />
      </div>
      <div className={styles.wide}>
        <CheckboxInput htmlName="consent" label="I agree that my details may be used to reply to this enquiry." value={values.consent === "yes"} onChange={(on: boolean) => change("consent", on ? "yes" : "")} />
        {errors.consent && <p role="alert" className={styles.error}>{errors.consent}</p>}
        <Link className={styles.privacy} href="/privacy">Read the privacy policy</Link>
      </div>
      <div className={styles.wide}>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isSending}
          label={kind === "quote" ? "Send request" : "Send message"}
        />
      </div>
      <div className={styles.wide} aria-live="polite">
        {result === "sent" && <Banner status="success" title="Your message has been sent." />}
        {result === "failed" && (
          <Banner status="error" title="Your message was not sent." description={`Please try again, or call ${contact.phone}.`} />
        )}
        {result === "not-connected" && (
          <Banner
            status="warning"
            title="Demo: your message was not sent."
            description={`This form is not connected yet. Please call ${contact.phone} or email ${contact.email}.`}
          />
        )}
      </div>
    </form>
  );
}
