import fs from "fs";

export const ServerCOmponentsTwo = () => {
  fs.readFileSync("src/components/server-component-one.tsx", "utf-8");
  return (
    <div>
      <h1>Server component two</h1>
    </div>
  );
};
