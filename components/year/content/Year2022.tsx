import { Lead } from "../Lead";
import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

export const content2022: YearContent = {
  badge: "March 2022",
  title: "Sitecore Hackathon 2022",
  intro: (
    <p>
      The 2022 Sitecore Hackathon is a free, online, community driven event
      organized by{" "}
      <a
        href="https://www.linkedin.com/in/akshaysura/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Akshay Sura
      </a>{" "}
      and supported by Sitecore. (Shout out to Pieter, Mark, and Tamas.) Teams
      that have signed up by 6 pm EST on February 18, 2022 have the opportunity
      to take part. Eligible teams will have 24 hours to build and submit a
      Sitecore module that best implements the idea for the Hackathon, as
      determined by our panel of judges. The window runs from Friday March 4th
      2022 at 8 PM EST to Saturday March 5th 2022 at 8 PM EST. The ideas will be
      announced an hour before the Hackathon starts on Friday March 4th 2022.
    </p>
  ),
  build: (
    <YearSection title="Ideas for the hackathon">
      <div className="year-prose">
        <p>
          The ideas for the 2022 Hackathon were E-Commerce, Extend CLI, and
          Extend MVP Site.
        </p>
      </div>
    </YearSection>
  ),
  requirements: (
    <>
      <YearSection title="Entry submission requirements">
        <div className="year-prose">
          <p>
            All teams must submit the following as part of their entry, no later
            than the end of the Hackathon on Saturday March 5th 2022 at 8 PM
            EST. The submitted entries must be based on{" "}
            <a
              href="https://dev.sitecore.net/Downloads/Sitecore_Experience_Platform/102/Sitecore_Experience_Platform_102.aspx"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sitecore 10.2
            </a>
            .
          </p>
          <ul>
            <li>
              <Lead>Sitecore setup.</Lead>The choice is yours as to how you
              install Sitecore locally for the Hackathon. There is no
              requirement on whether you set up with Docker, SIF/SIA, Sifon,
              SIFless, SIM, or some other creative approach. We do require that
              the installation steps are simple, few, and need no magic to get
              your submission working. We encourage you to perform a fresh
              install and follow your own documentation so that no steps are
              missed. It would be unwise to try any of these installation
              methods for the first time on the day of the Hackathon, because so
              much can go wrong. Do what you know well, and invest as much time
              as you can being creative on your solution.
            </li>
            <li>
              For those with prior experience with Docker, we provide a starter
              kit in a GitHub repository (thanks Anders) with a variety of
              options to speed things up.
            </li>
          </ul>
        </div>
      </YearSection>
      <YearSection title="Deliverables">
        <div className="year-prose">
          <p>
            Please read carefully and thoroughly to ensure you have not missed
            any of the requirements.
          </p>
          <ul>
            <li>
              <Lead>Code.</Lead>Notwithstanding the fact that value full
              creativity in your submission, we are going to be judgy here. We
              are judges, after all. Once your code is pushed to GitHub, we look
              for the following with no exceptions: cleanliness of code, clear
              documentation, and adherence to Sitecore best practices (Helix).
            </li>
            <li>
              <Lead>Documentation.</Lead>The documentation requirements are
              extremely important. If the judges are unable to get your
              Hackathon project running, then we cannot count it as complete.
              Push these to the GitHub repo readme: a short YouTube video (2-3
              minutes) describing your project submission purpose, setup
              instructions, and how to use it; and one to two pages of
              documentation describing your project submission purpose, with
              screenshots of the finished product and installation steps where
              appropriate.
            </li>
          </ul>
        </div>
      </YearSection>
    </>
  ),
  prizes: (
    <YearSection title="Prizes">
      <div className="year-prose">
        <p>
          The winning teams each receive a $200 Amazon gift card per team
          member, for a total of $600 per team for a three person team. The
          Amazon gift cards are emailed to the addresses on file no later than
          10 days after the winning team is announced. If Amazon gift cards are
          not available in the region, alternate arrangements will be made. We
          will showcase your company logo or your team photo on this website. No
          purchase necessary. Must 21 years or older at time of entry.
          Additional terms, conditions, and restrictions apply.
        </p>
      </div>
    </YearSection>
  ),
};
