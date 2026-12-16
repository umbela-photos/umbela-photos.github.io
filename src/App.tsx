import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Index from "@/pages/index";
import HowItWorksPage from "@/pages/how-it-works";
import SecurityPage from "@/pages/security";
import GetStartedPage from "@/pages/get-started";
import GoogleTakeoutPage from "@/pages/google-takeout";
import FaqPage from "@/pages/faq";
import ContributePage from "@/pages/contribute";
import AppPage from "@/pages/app";
import ServerPage from "@/pages/server";
import AiModelsPage from "@/pages/ai-models";
import NotFoundPage from "@/pages/not-found";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/app" element={<AppPage />} />
      <Route path="/server" element={<ServerPage />} />
      <Route path="/ai-models" element={<AiModelsPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/security" element={<SecurityPage />} />
      <Route path="/get-started" element={<GetStartedPage />} />
      <Route path="/guides/google-takeout" element={<GoogleTakeoutPage />} />
      <Route path="/faq" element={<FaqPage />} />
      <Route path="/contribute" element={<ContributePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
