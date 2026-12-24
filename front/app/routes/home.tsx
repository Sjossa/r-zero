import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Charlie" },
    { name: "description", content: "App de créations de bots" },
  ];
}

export default function Home() {
  return <h1>test</h1>;
}
