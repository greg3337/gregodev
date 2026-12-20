"use client";

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("cookie-settings-open"))}
      className="hover:text-foreground transition-colors"
    >
      Préférences cookies
    </button>
  );
}
