export const metadata = {
  title: "About Next.js",
};

export default function About() {
  console.log("About server components");
  return <div>About Us {new Date().toLocaleTimeString()}</div>;
}
