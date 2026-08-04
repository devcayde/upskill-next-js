"use-client";

import { serverSideFunction } from "@/utils/server-utlis";

export default function ClientRoutePage() {
  const result = serverSideFunction();
  return <h1>Client Route {result}</h1>;
}
