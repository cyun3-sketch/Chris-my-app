// components/RouteGuard.js
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { isAuthenticated } from "@/lib/authenticate";
import { useAtom } from "jotai";
import { favouritesAtom } from "../store";
import { getFavourites } from "@/lib/userData";

// Updated list of public routes
const PUBLIC_PATHS = ["/login", "/register", "/about"];

export default function RouteGuard({ children }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [, setFavouritesList] = useAtom(favouritesAtom);

  // Function to update favourites atom
  async function updateAtom() {
    setFavouritesList(await getFavourites());
  }

  useEffect(() => {
    // Update atoms first on initial load
    updateAtom();

    // Run auth check on initial load
    authCheck(router.pathname);

    // Run auth check on route change
    router.events.on("routeChangeComplete", authCheck);

    // Cleanup event listener
    return () => {
      router.events.off("routeChangeComplete", authCheck);
    };
  }, []);

  // Function to check authentication & redirect if needed
  function authCheck(url) {
    const path = url.split("?")[0];

    if (!isAuthenticated() && !PUBLIC_PATHS.includes(path)) {
      setAuthorized(false);
      router.push("/login");
    } else {
      setAuthorized(true);
    }
  }

  return <>{authorized && children}</>;
}