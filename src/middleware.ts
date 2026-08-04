import { NextResponse } from "next/server";

import { NextRequest } from "next/server";

/** 
export function middleware(request: NextRequest) {
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: "/profile",
};

*/

export function middleware(request: NextRequest) {
  //Cookies
  const response = NextResponse.next();
  const themePreference = request.cookies.get("theme");

  if (!themePreference) {
    response.cookies.set("theme", "dark");
  }

  //headers
  response.headers.set("custome-header", "cutom-value");

  return response;
}
