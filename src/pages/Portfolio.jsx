import { useState } from "react";

import portfolio from "../data/portfolio";

import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import PortfolioCard from "../components/ui/PortfolioCard";
import PortfolioModal from "../components/ui/PortfolioModal";

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <Section>

      <SectionHeading
        badge="Our Portfolio"
        title="Some Of Our Finest Printing Work"
        description="Explore a selection of premium printing and branding projects completed for our clients."
      />

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {portfolio.map((item) => (

          <div
            key={item.id}
            onClick={() => setSelectedProject(item)}
            className="cursor-pointer"
          >
            <PortfolioCard item={item} />
          </div>

        ))}

      </div>

      <PortfolioModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </Section>
  );
}