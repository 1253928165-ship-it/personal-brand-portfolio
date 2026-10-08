/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Articles from "./components/Articles";
import Works from "./components/Works";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black font-sans selection:bg-white selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Articles />
        <Works />
      </main>
      <Footer />
    </div>
  );
}
