import fs from "fs";
import { ServerCOmponentsTwo } from "./server-component-two";
import { ClientComponentsOne } from "./client-component-one";

export const ServerCOmponentsOne = () => {
  fs.readFileSync("src/components/server-component-one.tsx", "utf-8");
  return (
    <div>
      <h1>Server component one</h1>
      <ServerCOmponentsTwo />
    </div>
  );
};
