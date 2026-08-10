import Breadcrumbs from "../components/Breadcrumbs";
import Calculator from "../components/Calculator";
import { useLanguage } from "../context/LanguageContext";

export default function CalculatorPage() {
  const { t } = useLanguage();
  return (
    <div>
      <div className="mx-auto max-w-container px-6 pt-8">
        <Breadcrumbs items={[{ label: t("calculator") }]} />
      </div>
      <Calculator />
    </div>
  );
}
