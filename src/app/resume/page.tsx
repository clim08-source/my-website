import { redirect } from "next/navigation";

/** The resume button on the about page says how to get one. */
export default function Page() {
  redirect("/about");
}
