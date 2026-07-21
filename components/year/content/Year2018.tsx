import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

export const content2018: YearContent = {
  badge: "March 2018",
  title: "Sitecore Hackathon 2018",
  intro: (
    <p>
      The 2018 Sitecore Hackathon is a free online community driven event
      organized by{" "}
      <a
        href="https://www.linkedin.com/in/akshaysura/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Akshay Sura
      </a>{" "}
      and supported by Sitecore. (Shout out to Pieter and Mark.) Teams that have
      signed up by 6 pm EST February 16, 2018 will have the opportunity to
      participate in the contest. Eligible teams will have 24 hours to build and
      submit a Sitecore module best implementing the idea for the Hackathon, as
      determined by our panel of judges. The window runs from Friday March 2nd
      2018 at 8 PM EST to Saturday March 3rd 2018 at 8 PM EST. The idea(s) will
      be announced an hour before the Hackathon starts on March 2nd.
    </p>
  ),
  requirements: (
    <YearSection title="Entry submission requirements">
      <div className="year-prose">
        <p>
          All teams are required to submit the following as part of their entry
          submission on or before the end of the Hackathon on Saturday March 3rd
          2018 at 8 PM EST. The modules should be based on{" "}
          <a
            href="https://dev.sitecore.net/Downloads/Sitecore_Experience_Platform/90/Sitecore_Experience_Platform_90_Update1.aspx"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sitecore 9.0 rev. 171219 (Update-1)
          </a>
          .
        </p>
        <ul>
          <li>A Sitecore 9.0 module install package.</li>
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
            repository provided (2 to 5 pages): the module&apos;s purpose, its
            Sitecore Hackathon category, how the end user uses it, screenshots,
            and so on.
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
          The winning teams will each receive a $100 Amazon gift card per team
          member, making the total $300 per team. The Amazon gift cards will be
          emailed to the email addresses on file no later than 10 days after the
          winning team is announced. If Amazon gift cards are not available in
          the region, alternate arrangements will be made. We will showcase your
          company logo or your team photo on this website.
        </p>
        <p>
          As a bonus,{" "}
          <a
            href="http://www.teamdevelopmentforsitecore.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hedgehog
          </a>{" "}
          is sponsoring prizes for this year&apos;s Hackathon. Category winners
          will each receive free licenses for Razl 4.
        </p>
        <p>Here is the message from Hedgehog, kept verbatim:</p>
        <blockquote>
          <p>Compare & Merge Sitecore Databases at High Speed with Razl 4.0</p>
          <p>
            The latest version of Razl stays true to its core function: it
            allows developers to have a complete side by side comparison between
            two Sitecore databases. Helping our users get their work done faster
            is always our goal, so we&apos;ve added performance improvements and
            streamlined workflow including:
          </p>
          <ul>
            <li>
              Multi-threaded copy offers a huge time savings in moving items
              between servers.
            </li>
            <li>
              Custom field specific editor controls for editing/comparing
              multi-list fields, link fields, and Presentation Details.
            </li>
            <li>
              Toolbar search function allows developers to use the internal
              Sitecore search to find items, searching both servers
              simultaneously and displaying the result in the Deep Compare area.
            </li>
            <li>
              Improved multi-selection of items makes the tool much easier to
              use and improves the experience with Deep Compare.
            </li>
          </ul>
        </blockquote>
        <p>No purchase necessary. Must 21 years or older at time of entry.</p>
      </div>
    </YearSection>
  ),
};
