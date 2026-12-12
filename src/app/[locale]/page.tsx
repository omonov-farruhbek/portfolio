import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations("hero");

  return (
    <main id="main">
      <h1>{t("role")}</h1>
    </main>
  );
}
