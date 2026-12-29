/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, type ComponentType } from "react";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Layout } from "./components/layout/Layout";
import { withRetry } from "./lib/loading";
import { Home } from "./pages/Home";

// Every page but Home downloads when it is first visited.
const page = (load: () => Promise<Record<string, unknown>>, name: string) =>
  lazy(() => withRetry(load).then((module) => ({ default: module[name] as ComponentType })));

const About = page(() => import("./pages/About"), "About");
const Museums = page(() => import("./pages/Museums"), "Museums");
const MuseumDetail = page(() => import("./pages/MuseumDetail"), "MuseumDetail");
const JoinNetwork = page(() => import("./pages/JoinNetwork"), "JoinNetwork");
const AdminMuseums = page(() => import("./pages/AdminMuseums"), "AdminMuseums");
const VirtualTours = page(() => import("./pages/VirtualTours"), "VirtualTours");
const News = page(() => import("./pages/News"), "News");
const Themes = page(() => import("./pages/Themes"), "Themes");
const Events = page(() => import("./pages/Events"), "Events");
const Membership = page(() => import("./pages/Membership"), "Membership");
const Donate = page(() => import("./pages/Donate"), "Donate");
const MediaGallery = page(() => import("./pages/MediaGallery"), "MediaGallery");
const Shop = page(() => import("./pages/Shop"), "Shop");
const Contact = page(() => import("./pages/Contact"), "Contact");
const Game = page(() => import("./pages/Game"), "Game");
const NotFound = page(() => import("./pages/NotFound"), "NotFound");

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="museums" element={<Museums />} />
            <Route path="museums/:id" element={<MuseumDetail />} />
            <Route path="join-network" element={<JoinNetwork />} />
            <Route path="admin/museums" element={<AdminMuseums />} />
            <Route path="virtual-tours" element={<VirtualTours />} />
            <Route path="events" element={<Events />} />
            <Route path="themes" element={<Themes />} />
            <Route path="news" element={<News />} />
            <Route path="media" element={<MediaGallery />} />
            <Route path="membership" element={<Membership />} />
            <Route path="donate" element={<Donate />} />
            <Route path="shop" element={<Shop />} />
            <Route path="contact" element={<Contact />} />
            <Route path="game" element={<Game />} />
            <Route path="game/:id" element={<Game />} />
            {/* Addresses the old menu linked to. */}
            <Route path="visit" element={<Navigate to="/museums" replace />} />
            <Route path="whats-on" element={<Navigate to="/events" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
