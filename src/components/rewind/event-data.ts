import { Code2, Film, Music2, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type EventItem = {
  id: string;
  number: string;
  title: string;
  family: "TECH EVENT" | "NON-TECH EVENT";
  skin: string;
  image: string;
  imageAlt: string;
  subtitle?: string;
  description: string;
  rules: string[];
  participation: string;
  coordinator: string;
};

export const techEvents: EventItem[] = [
  {
    id: "vibe-coding",
    number: "01",
    title: "UI/UX DESIGN",
    family: "TECH EVENT",
    skin: "event-card--circuit",
    image: "/events/vibe-coding.jpg",
    imageAlt: "Students working together at desktop computers in a collaborative lab.",
    description: "Work through a creative UI/UX design challenge with other curious creators.",
    rules: ["[Add the event rules and regulations here.]"],
    participation: "Individual registration only.",
    coordinator: "[Add the coordinator's name and contact details.]",
  },
  {
    id: "ctf",
    number: "02",
    title: "CTF – CAPTURE THE FLAG",
    family: "TECH EVENT",
    skin: "event-card--flag",
    image: "/events/ctf.jpg",
    imageAlt: "A participant facing computer monitors filled with terminal and code screens.",
    description: "Put your security instincts to the test in a capture-the-flag challenge.",
    rules: ["[Add the event rules and regulations here.]"],
    participation: "Individual registration only.",
    coordinator: "[Add the coordinator's name and contact details.]",
  },
  {
    id: "rapid-fire",
    number: "03",
    title: "RAPID FIRE",
    family: "TECH EVENT",
    skin: "event-card--flash",
    image: "/events/rapid-fire.jpg",
    imageAlt: "A student marking answers on a quiz sheet in a classroom.",
    description: "Quick questions, quick thinking and a lively quiz atmosphere.",
    rules: ["[Add the event rules and regulations here.]"],
    participation: "Individual registration only.",
    coordinator: "[Add the coordinator's name and contact details.]",
  },
  {
    id: "sql-break-the-query",
    number: "04",
    title: "SQL: BREAK THE QUERY",
    family: "TECH EVENT",
    skin: "event-card--database",
    image: "/events/sql-break-query.jpg",
    imageAlt: "Developer viewing SELECT, JOIN, WHERE and GROUP BY in a SQL workbench.",
    description: "Explore database ideas through code, queries and problem-solving.",
    rules: ["[Add the event rules and regulations here.]"],
    participation: "Individual registration only.",
    coordinator: "[Add the coordinator's name and contact details.]",
  },
];

export const nonTechEvents: EventItem[] = [
  {
    id: "sports-tfi-quiz",
    number: "01",
    title: "SPORTS + TFI QUIZ",
    family: "NON-TECH EVENT",
    skin: "event-card--trophy",
    image: "/events/sports-tfi-quiz.jpg",
    imageAlt: "Students competing in an energetic outdoor team sports game.",
    description: "An energetic mix of sports and TFI trivia for curious fans.",
    rules: ["[Add the event rules and regulations here.]"],
    participation: "Individual registration only.",
    coordinator: "[Add the coordinator's name and contact details.]",
  },
  {
    id: "dancing",
    number: "02",
    title: "DANCING",
    family: "NON-TECH EVENT",
    skin: "event-card--dance",
    image: "/events/dancing.jpg",
    imageAlt:
      "Michael Jackson performing live onstage with his arms outstretched in a white costume.",
    description: "Bring movement, music and stage presence to the REWIND spotlight.",
    rules: ["[Add the event rules and regulations here.]"],
    participation: "Individual registration only.",
    coordinator: "[Add the coordinator's name and contact details.]",
  },
  {
    id: "movies-songs-memes",
    number: "03",
    title: "MOVIES + SONGS + MEMES",
    family: "NON-TECH EVENT",
    skin: "event-card--reel",
    image: "/events/movies-songs-memes.jpg",
    imageAlt: "Friends watching a movie together in a cinema.",
    subtitle: "GUESS IT BEFORE THE BEAT DROPS!",
    description: "A pop-culture celebration of movies, songs and meme moments.",
    rules: ["[Add the event rules and regulations here.]"],
    participation: "Individual registration only.",
    coordinator: "[Add the coordinator's name and contact details.]",
  },
  {
    id: "spot-events",
    number: "04",
    title: "SPOT EVENTS",
    family: "NON-TECH EVENT",
    skin: "event-card--spotlight",
    image: "/events/spot-events.jpg",
    imageAlt: "A group of students gathered around a tabletop activity.",
    description: "Quick, spontaneous activities that keep the festival energy moving.",
    rules: ["[Add the event rules and regulations here.]"],
    participation: "Individual registration only.",
    coordinator: "[Add the coordinator's name and contact details.]",
  },
];

export const reasonsToAttend: {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    number: "01",
    title: "Technology & Innovation",
    description: "Explore new ideas and give your curiosity the spotlight.",
    Icon: Code2,
  },
  {
    number: "02",
    title: "Competition & Challenges",
    description: "Take on a challenge, trust your instincts and make it count.",
    Icon: Trophy,
  },
  {
    number: "03",
    title: "Music & Entertainment",
    description: "Two days to share the energy, the laughs and the soundtrack.",
    Icon: Music2,
  },
  {
    number: "04",
    title: "Unforgettable Memories",
    description: "Make a moment worth playing back long after the fest.",
    Icon: Film,
  },
];
