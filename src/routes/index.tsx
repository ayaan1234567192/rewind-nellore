import { createFileRoute } from "@tanstack/react-router";
import { RewindPage } from "@/components/rewind/rewind-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "REWIND 2K26 | Narayana Engineering College, Nellore" },
      {
        name: "description",
        content:
          "Play it. Relive it. Rewind it! Join REWIND 2K26, a two-day celebration of technology, creativity and entertainment at Narayana Engineering College, Nellore.",
      },
      {
        property: "og:title",
        content: "REWIND 2K26 | Narayana Engineering College, Nellore",
      },
      {
        property: "og:description",
        content:
          "Play it. Relive it. Rewind it! Two days of technology, creativity and entertainment in Nellore.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RewindPage,
});