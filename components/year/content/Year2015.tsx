import Link from "next/link";
import { Lead } from "../Lead";
import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

export const content2015: YearContent = {
  badge: "January 2015",
  title: "Sitecore Hackathon 2015",
  intro: (
    <p>
      NTT DATA is sponsoring the 2015 Sitecore Hackathon. Teams that have signed
      up by 6 pm EST on January 20, 2015 have the opportunity to take part.
      Eligible teams will have 24 hours to build and submit a Sitecore module
      that best implements the idea for the Hackathon, as determined by our
      panel of judges. The window runs from Friday January 23rd 2015 at 8 PM EST
      to Saturday January 24th 2015 at 8 PM EST. The ideas will be announced an
      hour before the Hackathon starts on January 23rd.
    </p>
  ),
  build: (
    <YearSection title="Categories">
      <div className="year-prose">
        <p>
          This year, given the sheer volume of teams and the overwhelming
          response, we, along with Sitecore, decided to pick three different
          ideas in three different categories. We hope this appeals to all the
          teams in the competition. A winning team is picked for each category,
          provided enough entries are submitted per category.
        </p>
        <ul>
          <li>
            <Lead>Best Sitecore Integration Module.</Lead>Integration is key,
            and the whole world is open and ready to be integrated. Get creative
            and integrate with services, programs, devices, or combinations. Let
            Sitecore work together with anything non Sitecore and create
            something beyond your imagination.
          </li>
          <li>
            <Lead>Best Business User Experience Module.</Lead>Why not help our
            beloved business users with a better experience? Help your content
            editor, workflow manager, or marketer do an even better job. This is
            your moment to shine and make their life a bit easier.
          </li>
          <li>
            <Lead>Best Development Experience Module.</Lead>Developers,
            developers, developers. It is all about developers. As a developer
            you can never have enough tools or accelerator kits to make your
            work easier. Create anything that will help you. This is your
            challenge to make your own daily job a better and more fun
            experience.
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
          before the end of the Hackathon on Saturday January 24th 2015 at 8 PM
          EST.
        </p>
        <ol>
          <li>Specify which of the three categories your entry belongs to.</li>
          <li>A Sitecore 8 module.</li>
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
        </ol>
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
          winning team is announced. No purchase necessary. See the{" "}
          <Link href="/official-rules-2015/">Official Rules</Link> for complete
          details, including judging criteria and prize details.
        </p>
      </div>
    </YearSection>
  ),
};
