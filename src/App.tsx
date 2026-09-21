import { Routes, Route } from "react-router-dom";
import Index from "@/pages/index";
import HowItWorksPage from "@/pages/how-it-works";
import DownloadsPage from "@/pages/downloads";
import ContributePage from "@/pages/contribute";
import NotFoundPage from "@/pages/not-found";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/downloads" element={<DownloadsPage />} />
      <Route path="/contribute" element={<ContributePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
