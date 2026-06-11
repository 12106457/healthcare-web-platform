import { Switch, Route, Router as WouterRouter } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Doctors from "@/pages/Doctors";
import Gallery from "@/pages/Gallery";
import Testimonials from "@/pages/Testimonials";
import FAQ from "@/pages/FAQ";
import Contact from "@/pages/Contact";
import { useLocation } from "wouter";
import { useEffect } from "react";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#F9F5EF" }}>
      <div className="text-center">
        <div className="text-6xl mb-4">🦷</div>
        <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: "Georgia,serif", color: "#0B6E8A" }}>Page Not Found</h1>
        <p className="text-sm mb-6" style={{ color: "#4A5568" }}>Looks like this page doesn't exist.</p>
        <a href="/" className="px-6 py-3 rounded-full text-white font-bold text-sm" style={{ background: "#0B6E8A" }}>← Back to Home</a>
      </div>
    </div>
  );
}

function Router() {

  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  return (
    <>
      <Navbar />
      <main>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/doctors" component={Doctors} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/testimonials" component={Testimonials} />
          <Route path="/faq" component={FAQ} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

export default function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}
