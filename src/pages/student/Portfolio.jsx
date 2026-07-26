import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/portfolio.css";

import PortfolioHeader from "../../components/PortfolioHeader";
import ProjectCard from "../../components/ProjectCard";
import AchievementCard from "../../components/AchievementCard";
import SkillsOverview from "../../components/SkillsOverview";
import SocialPortfolio from "../../components/SocialPortfolio";
import CertificateGallery from "../../components/CertificateGallery";

function Portfolio() {
  return (
    <DashboardLayout>

      <PortfolioHeader />

      <div className="portfolio-grid">

        <ProjectCard />

        <AchievementCard />

      </div>

      <SkillsOverview />

      <div className="portfolio-grid">

        <SocialPortfolio />

        <CertificateGallery />

      </div>

    </DashboardLayout>
  );
}

export default Portfolio;