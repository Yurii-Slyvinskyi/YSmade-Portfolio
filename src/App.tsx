import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import Contact from "./pages/Contact";
import Experience from "./pages/Experience";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Projects from "./pages/Projects";

const easeOut = [0.22, 1, 0.36, 1] as const;

const pageMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.26, ease: easeOut },
};

export default function App() {
  const location = useLocation();

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-app-bg text-app-text antialiased">
      <CursorGlow />
      <Navbar />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-6 sm:px-8 md:pt-10 lg:px-10">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} {...pageMotion}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
