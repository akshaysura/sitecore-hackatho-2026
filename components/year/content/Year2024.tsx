import { Lead } from "../Lead";
import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

export const content2024: YearContent = {
  badge: "March 2024",
  title: "Sitecore Hackathon 2024",
  intro: (
    <p>
      The 2024 Sitecore Hackathon is a free online community-driven event
      organized by{" "}
      <a
        href="https://www.linkedin.com/in/akshaysura/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Akshay Sura
      </a>{" "}
      and supported by community judges. Teams that have signed up by{" "}
      <s>6 pm EST February 16, 2024</s> 6 pm EST February 23, 2024 have the
      opportunity to take part. Eligible teams will have 24 hours to build and
      submit a Sitecore module that best implements the idea for the Hackathon,
      as determined by our panel of judges. The window runs from Friday, March
      1st, 2024, at 8 PM EST to Saturday, March 2nd, 2024, at 8 PM EST. The
      ideas will be announced an hour before the Hackathon starts on Friday,
      March 1st, 2024, at 8 PM EST.
    </p>
  ),
  build: (
    <YearSection title="Ideas for the hackathon">
      <div className="year-prose">
        <ul>
          <li>Best use of AI</li>
          <li>Best Module for XM/XP or XM Cloud</li>
        </ul>
      </div>
    </YearSection>
  ),
  requirements: (
    <YearSection title="Entry submission requirements">
      <div className="year-prose">
        <p>
          All teams are required to submit the following as part of their entry
          submission no later than the end of the Hackathon on Saturday, March
          2nd, 2024, at 8 PM EST.
        </p>
        <p>
          <Lead>Sitecore setup.</Lead>The choice is yours as to how you install
          Sitecore locally for the Hackathon. There is no requirement on whether
          you set up with Docker, SIF/SIA, Sifon, SIFless, SIM, or [insert
          creative approach]. We do however require that the installation steps
          are simple, few, and require no magic to get your submission working.
          We encourage you to perform a fresh install and follow your own
          documentation to ensure that no steps are missed. It would be unwise
          to try any of these installation methods for the first time on the day
          of the Hackathon, because so much can go wrong. Do what you know well
          and invest as much time as you can to be creative working on your
          solution.
        </p>
        <p>
          <Lead>Deliverables.</Lead>Please read carefully and thoroughly to
          ensure you have not missed any of the requirements.
        </p>
        <p>
          <Lead>Code.</Lead>Notwithstanding the fact that we value full
          creativity in your submission, we are going to be judgy here (we are
          judges, after all). Once your code is pushed to GitHub, we will look
          for the following with no exceptions:
        </p>
        <ul>
          <li>Cleanliness of code</li>
          <li>Clear documentation</li>
          <li>Adherence to Sitecore best practices (Helix)</li>
        </ul>
        <p>
          <Lead>Documentation.</Lead>The documentation requirements are
          extremely important. If the judges are unable to get your Hackathon
          project running then we can&apos;t count it as complete. Here are the
          items we expect to be included, which must be pushed to the GitHub
          repo in the readme:
        </p>
        <ul>
          <li>
            A short YouTube video (2-3 minutes) describing your project
            submission purpose, setup instructions, and how to use it.
          </li>
          <li>
            One to two pages of documentation describing your project submission
            purpose, with screenshots of the finished product and installation
            steps with screenshots where appropriate.
          </li>
        </ul>
      </div>
    </YearSection>
  ),
  prizes: (
    <YearSection title="Prizes">
      <div className="year-prose">
        <p>
          The winning teams will each receive a $150 Amazon gift card per team
          member, making the total $450 per team for a three person team. The
          Amazon gift cards will be emailed to the email addresses on file. If
          Amazon gift cards are unavailable in the region, alternate
          arrangements will be made. We will showcase your company logo or your
          team photo on this website. No purchase necessary. Must be 21 years or
          older at the time of entry. Additional terms, conditions, and
          restrictions apply.
        </p>
      </div>
    </YearSection>
  ),
};
