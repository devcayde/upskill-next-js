import { cookies } from "next/headers";

export const metadata = {
  title: "About Next.js",
};

export default async function About() {
  console.log("About server components");
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme");
  console.log(theme);
  return <div>About Us {new Date().toLocaleTimeString()}</div>;
}
