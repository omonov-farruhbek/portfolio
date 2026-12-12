import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-32 sm:px-8">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="text-4xl font-bold tracking-tight">{t("title")}</h1>
      <Link href="/" className="text-gradient font-semibold underline-offset-4 hover:underline">
        {t("back")} →
      </Link>
    </div>
  );
}
