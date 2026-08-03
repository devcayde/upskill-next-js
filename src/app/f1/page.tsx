import Link from "next/link";

export default function F1() {
  return (
    <div>
      <h1>Folder 1 Page</h1>
      <Link href="/f1/f2">Go to Folder 2</Link>
      <Link href="/f3">Go to Folder 3</Link>
    </div>
  );
}
