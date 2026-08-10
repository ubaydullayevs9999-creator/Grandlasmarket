import Breadcrumbs from "../components/Breadcrumbs";
import About from "../components/About";
import WhyUs from "../components/WhyUs";
import Steps from "../components/Steps";
import { useLanguage } from "../context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <div>
      <div className="mx-auto max-w-container px-6 pt-8">
        <Breadcrumbs items={[{ label: t("about") }]} />
      </div>
      <About />
      <WhyUs />
      <Steps />
    </div>
  );
}
