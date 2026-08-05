"use client";

import { useState } from "react";
import { ClientComponentsTwo } from "./client-component-two";
import { ServerCOmponentsOne } from "./server-component-one";

export const ClientComponentsOne = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [name, setName] = useState("Batman");
  return (
    <div>
      <h1>Client component one</h1>
      <ClientComponentsTwo />
      {children}
    </div>
  );
};
