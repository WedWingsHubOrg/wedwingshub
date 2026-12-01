"use client";

import { useState, type FormEvent } from "react";
import { STUDIO_CONTACT_DETAILS } from "@/services/studio-profile-service";

interface WeddingEnquiryDetails {
  coupleNames: string;
  emailAddress: string;
  phoneNumber: string;
  weddingDate: string;
  weddingLocation: string;
  messageForStudio: string;
}

const EMPTY_WEDDING_ENQUIRY: WeddingEnquiryDetails = {
  coupleNames: "",
  emailAddress: "",
  phoneNumber: "",
  weddingDate: "",
  weddingLocation: "",
  messageForStudio: "",
};

const ENQUIRY_FIELD_DEFINITIONS: Array<{ fieldName: keyof WeddingEnquiryDetails; fieldLabel: string; inputType: string; isRequired: boolean }> = [
  { fieldName: "coupleNames", fieldLabel: "Your names", inputType: "text", isRequired: true },
  { fieldName: "emailAddress", fieldLabel: "Email", inputType: "email", isRequired: true },
  { fieldName: "phoneNumber", fieldLabel: "Phone", inputType: "tel", isRequired: false },
  { fieldName: "weddingDate", fieldLabel: "Wedding date", inputType: "date", isRequired: false },
  { fieldName: "weddingLocation", fieldLabel: "Venue / city", inputType: "text", isRequired: false },
];

function composeEnquiryMessage(weddingEnquiry: WeddingEnquiryDetails): string {
  return [
    `Names: ${weddingEnquiry.coupleNames}`,
    `Email: ${weddingEnquiry.emailAddress}`,
    `Phone: ${weddingEnquiry.phoneNumber || "-"}`,
    `Wedding date: ${weddingEnquiry.weddingDate || "-"}`,
    `Location: ${weddingEnquiry.weddingLocation || "-"}`,
    "",
    weddingEnquiry.messageForStudio,
  ].join("\n");
}

function buildEmailEnquiryLink(weddingEnquiry: WeddingEnquiryDetails): string {
  const emailSubject = encodeURIComponent(`Wedding enquiry — ${weddingEnquiry.coupleNames}`);
  return `mailto:${STUDIO_CONTACT_DETAILS.emailAddress}?subject=${emailSubject}&body=${encodeURIComponent(composeEnquiryMessage(weddingEnquiry))}`;
}

function buildWhatsappEnquiryLink(weddingEnquiry: WeddingEnquiryDetails): string {
  return `https://wa.me/${STUDIO_CONTACT_DETAILS.whatsappNumberDigitsOnly}?text=${encodeURIComponent(composeEnquiryMessage(weddingEnquiry))}`;
}

// No backend: the enquiry is handed to the visitor's email app or WhatsApp, pre-filled.
export function WeddingEnquiryForm() {
  const [weddingEnquiry, setWeddingEnquiry] = useState<WeddingEnquiryDetails>(EMPTY_WEDDING_ENQUIRY);

  const updateEnquiryField = (fieldName: keyof WeddingEnquiryDetails, fieldValue: string) =>
    setWeddingEnquiry({ ...weddingEnquiry, [fieldName]: fieldValue });

  const sendEnquiryByEmail = (formSubmitEvent: FormEvent<HTMLFormElement>) => {
    formSubmitEvent.preventDefault();
    window.location.href = buildEmailEnquiryLink(weddingEnquiry);
  };

  return (
    <form className="wedding-enquiry-form" onSubmit={sendEnquiryByEmail}>
      {ENQUIRY_FIELD_DEFINITIONS.map((fieldDefinition) => (
        <label key={fieldDefinition.fieldName} className="wedding-enquiry-form__field">
          <span className="eyebrow-label">{fieldDefinition.fieldLabel}</span>
          <input
            type={fieldDefinition.inputType}
            required={fieldDefinition.isRequired}
            value={weddingEnquiry[fieldDefinition.fieldName]}
            onChange={(changeEvent) => updateEnquiryField(fieldDefinition.fieldName, changeEvent.target.value)}
          />
        </label>
      ))}
      <label className="wedding-enquiry-form__field wedding-enquiry-form__field--full-width">
        <span className="eyebrow-label">Tell us about your day</span>
        <textarea
          rows={5}
          required
          value={weddingEnquiry.messageForStudio}
          onChange={(changeEvent) => updateEnquiryField("messageForStudio", changeEvent.target.value)}
        />
      </label>
      <div className="wedding-enquiry-form__actions">
        <button type="submit" className="solid-button">
          Send by email
        </button>
        <a href={buildWhatsappEnquiryLink(weddingEnquiry)} target="_blank" rel="noopener noreferrer" className="outline-button">
          Send on WhatsApp
        </a>
      </div>
    </form>
  );
}
