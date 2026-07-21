import { Lead } from "../Lead";
import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

// 2020, the other ranked year with no winners file. Winners were ranked first,
// second, and third, so they are prose, not award components. The three website
// types were build options teams chose from, not award categories. The
// submission-videos playlist is a real external link worth surfacing.
export const content2020: YearContent = {
  badge: "February 2020",
  title: "Sitecore Hackathon 2020",
  intro: (
    <p>
      The 2020 Sitecore Hackathon is a free, online, community driven event
      organized by{" "}
      <a
        href="https://www.linkedin.com/in/akshaysura/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Akshay Sura
      </a>{" "}
      and supported by Sitecore. (Shout out to Pieter, Mark, and Tamas.) Teams
      that have signed up by 6 pm EST on February 14, 2020 have the opportunity
      to take part. Eligible teams will have 24 hours to build and submit a
      Sitecore module that best implements the idea for the Hackathon, as
      determined by our panel of judges. The window runs from Friday February
      28th 2020 at 8 PM EST to Saturday February 29th 2020 at 8 PM EST. The
      ideas will be announced an hour before the Hackathon starts on February
      28th. We chose the date so that the announcements could be made at SUGCON
      EU 2020 in Budapest.
    </p>
  ),
  build: (
    <YearSection title="Ideas for the hackathon">
      <div className="year-prose">
        <ul>
          <li>
            <Lead>Sitecore Meetup Website.</Lead>In recent events the Meetup.com
            site began charging for registering and hosting meetings, along with
            other features that used to be free. Many of the Sitecore User
            Groups rely on Meetup.
          </li>
          <li>
            <Lead>Sitecore Marketplace Website.</Lead>The Marketplace was once
            the destination where popular modules were showcased to the
            community. Consider the ways modules can be shared and installed.
          </li>
          <li>
            <Lead>Sitecore Hackathon Website.</Lead>This idea is sooo meta.
            Several years have passed with the current version, and it is in
            need of a refresh.
          </li>
        </ul>
      </div>
    </YearSection>
  ),
  results: (
    <YearSection title="Results" id="results">
      <div className="year-prose">
        <p>
          First place went to XTeam. Their module takes the latest Sitecore 9.3
          components and directs them toward meeting the core needs of the
          Sitecore Marketplace website with minimal overhead.{" "}
          <a
            href="https://github.com/Sitecore-Hackathon/2020-XTeam"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub project
          </a>
          .
        </p>
        <p>
          Second place went to KATSU! Their solution enhances the current
          Marketplace website by letting Sitecore developers and the community
          install packages directly from the Sitecore instance.{" "}
          <a
            href="https://github.com/Sitecore-Hackathon/2020-KATSU"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub project
          </a>
          .
        </p>
        <p>
          Third place went to Already Tired. Their repository provides a sample
          that shows how to structure the Hackathon submissions.{" "}
          <a
            href="https://github.com/Sitecore-Hackathon/2020-Already-Tired"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub project
          </a>
          .
        </p>
        <p>
          <a
            href="https://www.youtube.com/playlist?list=PLTsWLdGIjK3gHjDMqSsLN2UdyXRqShQyO"
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch the 2020 submission videos on YouTube
          </a>
          .
        </p>
      </div>
    </YearSection>
  ),
  requirements: (
    <YearSection title="Entry submission requirements">
      <div className="year-prose">
        <p>
          All teams must submit the following as part of their entry, on or
          before the end of the Hackathon on Saturday February 29th 2020 at 8 PM
          EST. The modules should be based on{" "}
          <a
            href="https://dev.sitecore.net/Downloads/Sitecore_Experience_Platform/93/Sitecore_Experience_Platform_93_Initial_Release.aspx"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sitecore 9.3
          </a>
          , and if you are using commerce it should be Sitecore Experience
          Commerce 9.3.
        </p>
        <ol>
          <li>
            A deploy package (.zip) or a Sitecore module install package, with
            proper installation instructions.
          </li>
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
            repository provided to you (2 to 5 pages): the module&apos;s
            purpose, its Sitecore Hackathon category, how the end user uses it,
            screenshots, and so on.
          </li>
          <li>
            A 2 to 10 minute video explaining the module&apos;s functionality,
            as a link to a YouTube video: what problem was solved, how you
            solved it, and the end result.
          </li>
        </ol>
      </div>
    </YearSection>
  ),
  prizes: (
    <YearSection title="Prizes">
      <div className="year-prose">
        <p>
          The winning teams each receive a $200 Amazon gift card per team
          member, for a total of $600 for a three person team. The Amazon gift
          cards are emailed to the addresses on file no later than 10 days after
          the winning team is announced. If Amazon gift cards are not available
          in the region, alternate arrangements will be made. We will showcase
          your company logo or your team photo on this website. No purchase
          necessary. Must 21 years or older at time of entry.
        </p>
      </div>
    </YearSection>
  ),
};
