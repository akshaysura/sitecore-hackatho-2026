import Link from "next/link";
import { Lead } from "../Lead";
import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

export const content2016: YearContent = {
  badge: "January 2016",
  title: "Sitecore Hackathon 2016",
  intro: (
    <p>
      The 2016 Sitecore Hackathon is a free, online, community driven event
      organized by{" "}
      <a
        href="https://www.linkedin.com/in/akshaysura/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Akshay Sura
      </a>{" "}
      and supported by Sitecore. (Shout out to Pieter and Mark.) Teams that have
      signed up by 6 pm EST on January 18, 2016 have the opportunity to take
      part. Eligible teams will have 24 hours to build and submit a Sitecore
      module that best implements the idea for the Hackathon, as determined by
      our panel of judges. The window runs from Friday January 29th 2016 at 8 PM
      EST to Saturday January 30th 2016 at 8 PM EST. The ideas will be announced
      an hour before the Hackathon starts on January 29th.
    </p>
  ),
  build: (
    <YearSection title="Categories">
      <div className="year-prose">
        <ul>
          <li>
            <Lead>New Habitat Feature.</Lead>Create a new feature module for the
            Habitat website exhibiting a clearly defined business objective. The
            feature must have visible renderings on the public facing website
            and can optionally extend the Sitecore editing interfaces. Your
            feature must use the Habitat website to showcase the feature and use
            the marketing features and Sitecore xDB. Your video presentation
            must include a brief description of the business objective and use
            case, followed by an introduction to the actual implementation and
            functionality.
          </li>
          <li>
            <Lead>3rd Party System Integration.</Lead>Create an integration to a
            3rd party system in the Habitat example site. The solution can
            contain one or more new modules or can extend or customize the
            existing Habitat modules. During your video presentation, please
            introduce the 3rd party system including the purpose and use case of
            your integration, followed by an introduction to the actual
            implementation and functionality.
          </li>
          <li>
            <Lead>Customer Demo Site.</Lead>Showcase a customized customer demo
            site built on Habitat. A customer wants to hire you or your company
            to build their new Sitecore website, but they want you to prove your
            qualifications by building a POC of their new website and do a demo
            on it using the personalization features of Sitecore. The POC must
            be based on the Habitat example site. The video presentation should
            be an introduction to the company you are demoing for and their
            requirements, followed by the actual demo you would do in front of
            the customer&apos;s marketing director and team.
          </li>
        </ul>
      </div>
    </YearSection>
  ),
  requirements: (
    <YearSection title="Entry submission requirements">
      <div className="year-prose">
        <p>
          All teams must submit the following as part of their entry, on or
          before the end of the Hackathon on Saturday January 30th 2016 at 8 PM
          EST.
        </p>
        <ul>
          <li>
            <a
              href="https://dev.sitecore.net/en/Downloads/Sitecore_Experience_Platform/Sitecore_81/Sitecore_Experience_Platform_81_Update1.aspx"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sitecore 8.1 rev. 151207 (Update-1)
            </a>{" "}
            running on Habitat 1.0.0.319. Click here for more info on{" "}
            <a
              href="https://github.com/Sitecore/habitat/wiki"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sitecore Habitat
            </a>
            .
          </li>
          <li>A Sitecore 8.1 module install package.</li>
          <li>
            The module code. We look at cleanliness of code, commenting where
            necessary, code structure, and standard coding standards and naming
            conventions.
          </li>
          <li>
            A precise and clear installation instructions document (1 to 2
            pages).
          </li>
          <li>
            Module usage documentation (2 to 5 pages): the module&apos;s
            purpose, how the end user uses it, screenshots, and so on.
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
          member, for a total of $300 per team. The Amazon gift cards are
          emailed to the addresses on file no later than 10 days after the
          winning team is announced. This year we are also giving out physical
          trophies (1 per team) to keep on your desk, and a digital badge to
          showcase on your website or blog. We will showcase your company logo
          or your team photo. No purchase necessary. See the{" "}
          <Link href="/official-rules-2016/">Official Rules</Link> for complete
          details, including judging criteria and prize details.
        </p>
      </div>
    </YearSection>
  ),
};
