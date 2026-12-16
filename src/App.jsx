import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Work from "@/pages/Work";
import WorkCaseStudy from "@/pages/WorkCaseStudy";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import ContactPage from "@/pages/ContactPage";
import Careers from "@/pages/Careers";
import LegalPage from "@/pages/LegalPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="work" element={<Work />} />
          <Route path="work/:slug" element={<WorkCaseStudy />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="careers" element={<Careers />} />
          <Route
            path="terms-and-conditions"
            element={
              <LegalPage
                title="Terms and Conditions"
                path="/terms-and-conditions"
              />
            }
          />
          <Route
            path="privacy-policy"
            element={<LegalPage title="Privacy policy" path="/privacy-policy" />}
          />
          <Route
            path="cookies-policy"
            element={<LegalPage title="Cookies policy" path="/cookies-policy" />}
          />
          {/* Route from the previous site */}
          <Route
            path="project-cases"
            element={<Navigate to="/work" replace />}
          />
          <Route path="about-us" element={<Navigate to="/about" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
