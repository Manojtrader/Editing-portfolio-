/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioGrid } from './components/PortfolioGrid';
import { VideoLightbox } from './components/VideoLightbox';
import { ServicesSection } from './components/ServicesSection';
import { WebsiteShowcase } from './components/WebsiteShowcase';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VideoProject } from './data/projects';

export default function App() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [lightboxProject, setLightboxProject] = useState<VideoProject | null>(null);

  const handleOpenLightbox = (project: VideoProject) => {
    // Pause any inline hero/card video before opening theater mode
    setActiveVideoId(null);
    setLightboxProject(project);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060607] text-[#F4F1EA]">
        <Header />

        <main>
          <Hero
            activeVideoId={activeVideoId}
            onActivateVideo={setActiveVideoId}
            onOpenLightbox={handleOpenLightbox}
          />

          <PortfolioGrid
            activeVideoId={activeVideoId}
            onActivateVideo={setActiveVideoId}
            onOpenLightbox={handleOpenLightbox}
          />

          <ServicesSection />

          <WebsiteShowcase />

          <ContactSection />
        </main>

        <Footer />

        <VideoLightbox
          project={lightboxProject}
          onClose={() => setLightboxProject(null)}
          onSelectProject={(project) => setLightboxProject(project)}
        />
      </div>
    </MotionConfig>
  );
}
