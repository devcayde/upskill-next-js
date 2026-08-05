"use client";

import { useState } from "react";

export const NavSearch = () => {
  console.log("NavSearch renders");

  const [search, setSearch] = useState("");

  return (
    <div>
      <h1>NavSearch input</h1>
    </div>
  );
};
