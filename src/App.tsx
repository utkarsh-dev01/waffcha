import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import type { MenuFilterId } from './data/menuData';
import { NAV_LINKS } from './data/waffchaData';
import { BestsellersSection } from './sections/BestsellersSection';
import { GallerySection } from './sections/GallerySection';
import { HeroSection } from './sections/HeroSection';
import { LocationSection } from './sections/LocationSection';
import { MenuSection } from './sections/MenuSection';
import { StorySection } from './sections/StorySection';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeMenuFilter, setActiveMenuFilter] = useState<MenuFilterId>('all');
  const [draftQuantities, setDraftQuantities] = useState<Record<string, number>>(
    {},
  );
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);

  const orderCount = useMemo(
    () =>
      Object.values(draftQuantities).reduce((sum, count) => sum + count, 0),
    [draftQuantities],
  );

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setDraftQuantities((prev) => {
      const nextCount = Math.max(0, (prev[itemId] ?? 0) + delta);
      if (nextCount === 0) {
        const { [itemId]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: nextCount };
    });
  };

  const handleClearDraft = () => setDraftQuantities({});

  useEffect(() => {
    const sectionElements = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Navbar
        activeSection={activeSection}
        orderCount={orderCount}
        onOpenOrderDrawer={() => setOrderDrawerOpen(true)}
      />
      <main className="flex-1">
        <HeroSection />
        <MenuSection
          activeFilter={activeMenuFilter}
          onFilterChange={setActiveMenuFilter}
          draftQuantities={draftQuantities}
          onUpdateQuantity={handleUpdateQuantity}
        />
        <BestsellersSection onSelectCategory={setActiveMenuFilter} />
        <StorySection />
        <GallerySection />
        <LocationSection onOpenOrderDrawer={() => setOrderDrawerOpen(true)} />
      </main>
      <Footer
        onSelectCategory={setActiveMenuFilter}
        onOpenOrderDrawer={() => setOrderDrawerOpen(true)}
      />
      <OrderDrawer
        isOpen={orderDrawerOpen}
        onClose={() => setOrderDrawerOpen(false)}
        draftQuantities={draftQuantities}
        onUpdateQuantity={handleUpdateQuantity}
        onClearDraft={handleClearDraft}
      />
    </div>
  );
}
