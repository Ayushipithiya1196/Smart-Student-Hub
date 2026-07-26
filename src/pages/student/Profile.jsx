import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/profile.css";

import ProfileCard from "../../components/ProfileCard";
import PersonalInfo from "../../components/PersonalInfo";
import AcademicInfo from "../../components/AcademicInfo";
import SkillsCard from "../../components/SkillsCard";
import AchievementTimeline from "../../components/AchievementTimeline";
import ResumeCard from "../../components/ResumeCard";
import SocialLinks from "../../components/SocialLinks";

function Profile() {
  return (
    <DashboardLayout>

      <h1 className="page-title">Student Profile</h1>

      <div className="profile-grid">

        <div className="left-column">
          <ProfileCard />
          <ResumeCard />
          <SocialLinks />
        </div>

        <div className="right-column">
          <PersonalInfo />
          <AcademicInfo />
          <SkillsCard />
          <AchievementTimeline />
        </div>

      </div>

    </DashboardLayout>
  );
}

export default Profile;