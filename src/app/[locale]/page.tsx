import { getTranslations } from "next-intl/server";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default async function HomePage() {
  const t = await getTranslations("hero");

  return (
    <main id="main">
      {/* Temporary until the header lands (Task 5). */}
      <ThemeToggle />
      <h1>{t("role")}</h1>
    </main>
  );
}
