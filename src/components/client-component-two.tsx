"use client";

import { useState } from "react";

export const ClientComponentsTwo = () => {
  const [name, setName] = useState("Batman");
  return (
    <div>
      <h1>Client component two</h1>
    </div>
  );
};
