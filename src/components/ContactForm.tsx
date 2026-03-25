"use client";

import Script from "next/script";

export default function ContactForm() {
  return (
    <>
      <iframe
        src="https://api.leadconnectorhq.com/widget/booking/uZAKCCER1YmgDv34LP2d"
        style={{ width: "100%", border: "none", overflow: "hidden" }}
        scrolling="no"
        id="uZAKCCER1YmgDv34LP2d_1774305162422"
        className="min-h-[1000px]"
      />
      <Script
        src="https://link.msgsndr.com/js/form_embed.js"
        strategy="lazyOnload"
      />
    </>
  );
}
