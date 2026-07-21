import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

export const content2019: YearContent = {
  badge: "March 2019",
  title: "Sitecore Hackathon 2019",
  intro: (
    <p>
      The 2019 Sitecore Hackathon is a free, online, community driven event
      organized by{" "}
      <a
        href="https://www.linkedin.com/in/akshaysura/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Akshay Sura
      </a>{" "}
      and supported by Sitecore. (Shout out to Pieter and Mark.) Teams that have
      signed up by 6 pm EST on February 15, 2019 have the opportunity to take
      part. Eligible teams will have 24 hours to build and submit a Sitecore
      module that best implements the idea for the Hackathon, as determined by
      our panel of judges. The window runs from Friday March 1st 2019 at 8 PM
      EST to Saturday March 2nd 2019 at 8 PM EST. The ideas will be announced an
      hour before the Hackathon starts on March 1st. We chose the date so that
      the announcements could be made at SUGCON EU 2019 on April 4th 2019 in
      London.
    </p>
  ),
  build: (
    <YearSection title="Ideas for the hackathon">
      <div className="year-prose">
        <ul>
          <li>
            Best enhancement to the Sitecore Admin (XP) UI for Content Editors &
            Marketers
          </li>
          <li>Best enhancement to Sitecore Commerce Business Tools UI</li>
          <li>
            Best extension of the editing experience for SXA in Experience
            Editor
          </li>
          <li>Best use of SPE to help Content authors and Marketers</li>
          <li>
            Best enhancement to JSS to change a JSS component rendering behavior
            based on user&apos;s session data
          </li>
          <li>Best use of xConnect and/or Universal Tracker</li>
        </ul>
      </div>
    </YearSection>
  ),
  requirements: (
    <YearSection title="Entry submission requirements">
      <div className="year-prose">
        <p>
          All teams must submit the following as part of their entry, on or
          before the end of the Hackathon on Saturday March 2nd 2019 at 8 PM
          EST. The modules should be based on{" "}
          <a
            href="https://dev.sitecore.net/Downloads/Sitecore_Experience_Platform/91/Sitecore_Experience_Platform_91_Initial_Release.aspx"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sitecore 9.1 (Initial Release)
          </a>
          , unless your entry is commerce related, in which case you could use
          Sitecore Experience Platform 9.0 Update-2 with Sitecore Experience
          Commerce 9.0 Update-3.
        </p>
        <ul>
          <li>A Sitecore 9.1 module install package.</li>
          <li>
            The module code in the Git source repository provided. We look at
            cleanliness of code, commenting where necessary, code structure, and
            standard coding standards and naming conventions.
          </li>
          <li>
            A precise and clear installation instructions document (1 to 2
            pages).
          </li>
          <li>
            Module usage documentation in the Readme.md file on the Git
            repository (2 to 5 pages): the module&apos;s purpose, its Sitecore
            Hackathon category, how the end user uses it, screenshots, and so
            on.
          </li>
          <li>
            A 2 to 10 minute video explaining the module&apos;s functionality,
            as a link to a YouTube video: what problem was solved, how you
            solved it, and the end result.
          </li>
        </ul>
      </div>
    </YearSection>
  ),
  prizes: (
    <YearSection title="Prizes">
      <div className="year-prose">
        <p>
          The winning teams each receive a $100 Amazon gift card per team
          member, for a total of $300 for a three person team. The Amazon gift
          cards are emailed to the addresses on file no later than 10 days after
          the winning team is announced. If Amazon gift cards are not available
          in the region, alternate arrangements will be made. We will showcase
          your company logo or your team photo on this website.
        </p>
        <p>
          <a
            href="http://www.teamdevelopmentforsitecore.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hedgehog
          </a>{" "}
          is sponsoring prizes for this year&apos;s Hackathon. Category winners
          each receive 1 free license for TDS and 1 server license with a 2 user
          count for Avtor, per winning member of the winning team.
        </p>
        <p>
          <a
            href="https://www.brimit.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Brimit
          </a>{" "}
          is also sponsoring prizes this year to bring more teams to the
          Sitecore Hackathon. Each winning member of the team receives a free
          user registration for{" "}
          <a
            href="https://www.sugcon.eu/"
            target="_blank"
            rel="noopener noreferrer"
          >
            SUGCON EU 2020
          </a>
          , worth €350 per member.
        </p>
        <p>No purchase necessary. Must 21 years or older at time of entry.</p>
      </div>
    </YearSection>
  ),
};
