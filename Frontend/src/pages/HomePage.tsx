import { useEffect } from 'react';
import { AboutPreview } from '../components/sections/AboutPreview';
import { Capabilities } from '../components/sections/Capabilities';
import { EnquiryCTA } from '../components/sections/EnquiryCTA';
import { Hero } from '../components/sections/Hero';
import { ProductCategories } from '../components/sections/ProductCategories';
import { ProjectCapabilities } from '../components/sections/ProjectCapabilities';
import { Solutions } from '../components/sections/Solutions';
import { TurnkeyLaboratory } from '../components/sections/TurnkeyLaboratory';
import { COMPANY } from '../data/company';

export function HomePage() {
  useEffect(() => {
    document.title = `${COMPANY.shortName} | ${COMPANY.legalName}`;
  }, []);

  return (
    <>
      <Hero />
      <Capabilities />
      <AboutPreview />
      <Solutions />
      <ProductCategories />
      <TurnkeyLaboratory />
      <ProjectCapabilities />
      <EnquiryCTA />
    </>
  );
}
