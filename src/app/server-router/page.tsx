

import { serverSideFunction } from "@/utils/server-utlis";

export default function ServerRoutePage() {
  const result = serverSideFunction();
  return <h1>Server Route {result}</h1>;
}
