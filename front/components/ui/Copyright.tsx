import { site } from "@/data/site";

// Cached so the year is computed at build time, not on every request.
export default async function Copyright() {
  "use cache";
  return (
    <p>
      © {new Date().getFullYear()} {site.name}. All rights reserved.
    </p>
  );
}
