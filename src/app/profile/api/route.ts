import { type NextRequest } from "next/dist/server/web/spec-extension/request";

import { headers } from "next/headers";

//First option

// export async function GET(request: NextRequest) {
//   const requestHeaders = new Headers(request.headers);
//   console.log(requestHeaders.get("Authorization"));

//   return new Response("Profile data");
// }

export async function GET(request: NextRequest) {
  const headerList = await headers();

  console.log(headerList.get("Authorization"));

  return new Response("<h1>Profile data</h1>", {
    headers: {
      "Content-Type": "text/html",
    },
  });
}
