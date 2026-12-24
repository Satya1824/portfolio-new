import Link from "next/link";

export default function NotFound() {
  return (
    <main className="missing">
      <h1>Nothing under this sun</h1>
      <p>This page does not exist.</p>
      <Link href="/">Go to the opening</Link>
    </main>
  );
}
