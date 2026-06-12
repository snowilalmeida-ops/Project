import "../About.css";

import { AboutHero } from "../AboutHero.jsx";
import { AboutStory } from "../AboutStory.jsx";
import { AboutMission } from "../AboutMission.jsx";
import { AboutTeam } from "../AboutTeam.jsx";
import { AboutStats } from "../AboutStats.jsx";

export function About() {
    return (
        <>
            <AboutHero />
            <AboutStory />
            <AboutMission />
            <AboutTeam />
            <AboutStats />
        </>
    );
}