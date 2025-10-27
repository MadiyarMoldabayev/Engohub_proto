import { Metadata } from "next";
import { getTeamMembers } from "@/features/teamMembers";
import AboutHero from "./components/AboutHero";
import AboutMissionVision from "./components/AboutMissionVision";
import AboutValues from "./components/AboutValues";
import AboutTeam from "./components/AboutTeam";
import AboutGoals from "./components/AboutGoals";

export const metadata: Metadata = {
  title: "О нас - NGO Consult Hub",
  description: "Узнайте о нашей миссии, видении, ценностях и команде экспертов.",
};

export default async function AboutPage() {
  const [team] = await Promise.all([getTeamMembers()]);

  return (
    <div className="min-h-screen bg-white">
      <AboutHero />
      <AboutMissionVision />
      <AboutValues />
      <AboutTeam team={team} />
      <AboutGoals />
    </div>
  );
}
