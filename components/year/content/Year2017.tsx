import Link from "next/link";
import { Lead } from "../Lead";
import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

export const content2017: YearContent = {
  badge: "March 2017",
  title: "Sitecore Hackathon 2017",
  intro: (
    <p>
      The 2017 Sitecore Hackathon is a free, online, community driven event
      organized by{" "}
      <a
        href="https://www.linkedin.com/in/akshaysura/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Akshay Sura
      </a>{" "}
      and supported by Sitecore. (Shout out to Pieter and Mark.) Teams that have
      signed up by 6 pm EST on February 17, 2017 have the opportunity to take
      part. Eligible teams will have 24 hours to build and submit a Sitecore
      module that best implements the idea for the Hackathon, as determined by
      our panel of judges. The window runs from Friday March 3rd 2017 at 8 PM
      EST to Saturday March 4th 2017 at 8 PM EST. The ideas will be announced an
      hour before the Hackathon starts on March 3rd.
    </p>
  ),
  build: (
    <YearSection title="Categories">
      <div className="year-prose">
        <ul>
          <li>
            <Lead>Azure PaaS Module.</Lead>Sitecore on Azure Web Apps opens a
            whole world of potential. It is up to you to create a module that
            can help you and others in any way possible.
          </li>
          <li>
            <Lead>Sitecore Experience Accelerator.</Lead>With its components
            based architecture, SXA is the ideal candidate for a module. Give
            your creativity a boost and try to develop a module that can be used
            in conjunction with SXA.
          </li>
          <li>
            <Lead>Habitat.</Lead>If you are a Sitecore developer you must have
            heard of Habitat. There are numerous ways Habitat can be used and
            extended. Do you have an idea on missing functionality? This is your
            moment to shine and share your Habitat module.
          </li>
          <li>
            <Lead>Data Exchange Framework.</Lead>Sitecore has always been used
            to integrate with various other systems. Now the Data Exchange
            Framework provides a framework that takes care of all the
            scaffolding and allows you to focus on the actual integration. Go
            wild and create an integration that helps you and others.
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
          before the end of the Hackathon on Saturday March 4th 2017 at 8 PM
          EST. The modules should be based on{" "}
          <a
            href="https://dev.sitecore.net/Downloads/Sitecore_Experience_Platform/82/Sitecore_Experience_Platform_82_Update2.aspx"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sitecore 8.2 rev. 161221 (Update-2)
          </a>
          .
        </p>
        <ol>
          <li>A Sitecore 8.2 module install package.</li>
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
    <>
      <YearSection title="Prizes">
        <div className="year-prose">
          <p>
            The winning teams each receive a $100 Amazon gift card per team
            member, for a total of $300 per team. The Amazon gift cards are
            emailed to the addresses on file no later than 10 days after the
            winning team is announced. This year we are also giving out physical
            trophies (1 per team) to showcase on your desk, and a digital badge
            to showcase on your website or blog. We will showcase your company
            logo or your team photo on this website.
          </p>
          <p>
            No purchase necessary. Additional terms, conditions and restrictions
            apply. See the{" "}
            <Link href="/official-rules-2017/">Official Rules</Link> for
            complete details, including judging criteria and prize details.
          </p>
        </div>
      </YearSection>
      <YearSection title="Sponsor">
        <div className="year-prose">
          <p>
            As a bonus,{" "}
            <a
              href="http://www.teamdevelopmentforsitecore.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hedgehog
            </a>{" "}
            is sponsoring prizes for this year&apos;s Hackathon. Category
            winners will each receive free licenses for all three Hedgehog
            tools. The message from Hedgehog is reproduced verbatim.
          </p>
          <blockquote>
            <p>
              TDS is globally accepted by individuals to enterprise teams for
              Sitecore development and deployment methods. It reduces deployment
              time by allowing developers to leverage a continuous integration
              or automated deployment strategy while seamlessly merging changes.
            </p>
            <p>
              Razl allows developers to have a complete side by side comparison
              between two Sitecore databases; highlighting features that are
              missing or not up to date. Razl also gives developers the ability
              to simply move the item from one database to another.
            </p>
            <p>
              Feydra is Sitecore front-end development done your way. It bridges
              the gap and eliminates friction between front-end and back-end
              developers, allowing front-end to work with the tools that
              they&apos;re used to while eliminating the need to create
              individual Sitecore instances and upgrades for each developer.
            </p>
            <p>
              Take this opportunity to try each platform for free and experience
              the difference for yourself.
            </p>
            <p>
              To maximize the Hackathon experience, Hedgehog will be offering
              all Hackathon participants 2-week free trial licenses for TDS
              Classic, Razl and Feydra for use during the competition. The
              licenses will be valid February 25, 2017 to March 11, 2017 to give
              teams plenty of time to set them up, configure and enjoy them!
            </p>
          </blockquote>
        </div>
      </YearSection>
    </>
  ),
};
