import { type NextRequest } from "next/dist/server/web/spec-extension/request";

import { headers, cookies } from "next/headers";

//First option

// export async function GET(request: NextRequest) {
//   const requestHeaders = new Headers(request.headers);
//   console.log(requestHeaders.get("Authorization"));

//   return new Response("Profile data");
// }

export async function GET(request: NextRequest) {
  const headerList = await headers();
  console.log(headerList.get("Authorization"));

  const theme = request.cookies.get("theme");
  console.log(theme);

  const cookieStore = await cookies();

  cookieStore.set("resultsPerPage", "20");
  console.log(cookieStore.get("resultsPerPage"));

  return new Response("<h1>Profile data</h1>", {
    headers: {
      "Content-Type": "text/html",
      "Set-Cookie": "theme=light",
    },
  });
}
