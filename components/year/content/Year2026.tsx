import { Lead } from "../Lead";
import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

export const content2026: YearContent = {
  badge: "March 2026",
  title: "Sitecore Hackathon 2026",
  intro: (
    <p>
      The 2026 Sitecore Hackathon is a free online community-driven event
      organized by{" "}
      <a
        href="https://www.linkedin.com/in/akshaysura/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Akshay Sura
      </a>{" "}
      and supported by community judges. Teams that have signed up by 6 pm EST
      February 20, 2026 will have the opportunity to participate in the contest.
      Eligible teams will have 24 hours to build and submit a Sitecore module
      best implementing the idea for the Hackathon, as determined by our panel
      of judges. The window runs from Friday, March 6th, 2026, at 8 PM EST to
      Saturday, March 7th, 2026, at 8 PM EST. The idea(s) will be announced an
      hour before the Hackathon starts on Friday, March 6th, 2026, at 8 PM EST.
    </p>
  ),
  requirements: (
    <YearSection title="Deliverables">
      <div className="year-prose">
        <p>
          Please read carefully and thoroughly to ensure you have not missed any
          of the requirements.
        </p>
        <p>
          <Lead>Code.</Lead>Notwithstanding the fact that we value full
          creativity in your submission, we are going to be judgy here. We are
          judges, after all. Once your code is pushed to GitHub, we will look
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
          project running then we can&apos;t count it as complete. Here are
          items we expect to be included which must be pushed to the GitHub repo
          in the readme:
        </p>
        <ul>
          <li>
            Short YouTube video (2-3 minutes) describing your project submission
            purpose, setup instructions, and how to use it.
          </li>
          <li>
            One to two pages of documentation describing your project submission
            purpose with screenshots of the finished product and installation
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
          member, making the total $450 per team for a three-person team. The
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
