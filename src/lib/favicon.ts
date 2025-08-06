import { Metadata } from "next";

export const favicon: Metadata["icons"] = {
  icon: [
    {
      href: "/favicons/favicon.ico",
      url: "/favicons/favicon.ico",
      type: "image/x-icon",
    },
    {
      href: "/favicons/favicon-16x16.png",
      url: "/favicons/favicon-16x16.png",
      sizes: "16x16",
      type: "image/png",
    },
    {
      href: "/favicons/favicon-32x32.png",
      url: "/favicons/favicon-32x32.png",
      sizes: "32x32",
      type: "image/png",
    },
    {
      href: "/favicons/android-chrome-192x192.png",
      url: "/favicons/android-chrome-192x192.png",
      sizes: "192x192",
      type: "image/png",
    },
    {
      href: "/favicons/android-chrome-512x512.png",
      url: "/favicons/android-chrome-512x512.png",
      sizes: "512x512",
      type: "image/png",
    },
  ],
  shortcut: [
    {
      href: "/favicons/favicon.ico",
      url: "/favicons/favicon.ico",
      type: "image/x-icon",
    },
  ],
  apple: [
    {
      href: "/favicons/apple-touch-icon.png",
      url: "/favicons/apple-touch-icon.png",
      sizes: "180x180",
      type: "image/png",
    },
  ],
};
