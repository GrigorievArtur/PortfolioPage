import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

const email = "GrigorievArtur@proton.me";

export default function EmailContact() {
  const [status, setStatus] = useState("");
  const contact = useRef(null);
  const button = useRef(null);
  const open = status !== "";

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event) {
      if (!contact.current.contains(event.target)) setStatus("");
    }

    function handleEscape(event) {
      if (event.key !== "Escape") return;
      setStatus("");
      if (contact.current.contains(document.activeElement)) {
        button.current.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  async function toggleEmail() {
    if (open) {
      setStatus("");
      return;
    }

    setStatus("Copying…");
    let result;
    try {
      await navigator.clipboard.writeText(email);
      result = "Copied!";
    } catch {
      result = "Select to copy";
    }
    setStatus((current) => (current === "Copying…" ? result : current));
  }

  function selectAddress(event) {
    event.currentTarget.select();
  }

  return (
    <div className="emailContact" ref={contact}>
      <button
        className="contact contactPrimary emailButton"
        type="button"
        ref={button}
        aria-expanded={open}
        aria-controls="emailPopover"
        onClick={toggleEmail}
      >
        <Icon className="contactIcon" name="email" />
        Email
      </button>
      <div className="emailPopover" id="emailPopover" inert={!open}>
        <input
          className="emailAddress"
          aria-label="Email address"
          value={email}
          readOnly
          onFocus={selectAddress}
          onClick={selectAddress}
        />
        <div className="emailPopoverActions">
          <span aria-hidden="true">{status}</span>
          <a href={"mailto:" + email}>Open mail app</a>
        </div>
      </div>
      <span className="emailAnnouncement" role="status">
        {status === "Copied!" && "Email address copied to clipboard."}
        {status === "Select to copy" &&
          "Select the email address to copy it manually."}
      </span>
    </div>
  );
}
