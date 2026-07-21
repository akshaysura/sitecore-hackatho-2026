import { Lead } from "../Lead";
import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

export const content2021: YearContent = {
  badge: "March 2021",
  title: "Sitecore Hackathon 2021",
  intro: (
    <p>
      The 2021 Sitecore Hackathon is a free, online, community driven event
      organized by{" "}
      <a
        href="https://www.linkedin.com/in/akshaysura/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Akshay Sura
      </a>{" "}
      and supported by Sitecore. (Shout out to Pieter, Mark, and Tamas.) Teams
      that have signed up by 6 pm EST on February 12, 2021 have the opportunity
      to take part. Eligible teams will have 24 hours to build and submit a
      Sitecore module that best implements the idea for the Hackathon, as
      determined by our panel of judges. The window runs from Friday March 5th
      2021 at 8 PM EST to Saturday March 6th 2021 at 8 PM EST. The ideas will be
      announced an hour before the Hackathon starts on March 5th.
    </p>
  ),
  build: (
    <YearSection title="Ideas for the hackathon">
      <div className="year-prose">
        <ul>
          <li>
            The best enhancement to the Sitecore Admin (XP) for Content Editors
            and Marketers
          </li>
          <li>The best enhancement to SXA</li>
          <li>Best use of SPE to help content authors and marketers</li>
          <li>Best use of Headless using JSS or .NET</li>
        </ul>
      </div>
    </YearSection>
  ),
  requirements: (
    <>
      <YearSection title="Entry submission requirements">
        <div className="year-prose">
          <p>
            All teams must submit the following as part of their entry, no later
            than the end of the Hackathon on Saturday, March 6th, 2021 at 8 PM
            EST. The submitted module must be based on Sitecore 10.1 XM or XP.
            Because of the complexity of Commerce, no Commerce submissions will
            be accepted.
          </p>
        </div>
      </YearSection>
      <YearSection title="Sitecore setup">
        <div className="year-prose">
          <p>
            The choice is yours as to how you install Sitecore locally for the
            Hackathon. There is no requirement on whether you set up with
            Docker, SIF/SIA, Sifon, SIFless, SIM, or your own creative approach.
            We do require that the installation steps are simple, few, and need
            no magic to get your submission working. We encourage you to do a
            fresh install and follow your own documentation so that no steps are
            missed. It would be unwise to try any of these installation methods
            for the first time on the day of the Hackathon, because so much can
            go wrong. Do what you know well, and invest as much time as you can
            being creative on your solution. For those with prior Docker
            experience, we have provided a{" "}
            <a
              href="https://github.com/Sitecore-Hackathon/Boilerplate/blob/main/STARTERKIT_INSTRUCTIONS.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              Starter Kit
            </a>{" "}
            in this GitHub repository (thanks Anders) with a variety of options
            to speed things up.
          </p>
        </div>
      </YearSection>
      <YearSection title="Deliverables">
        <div className="year-prose">
          <p>
            Please read carefully and thoroughly to ensure you have not missed
            any of the requirements.
          </p>
          <p>
            <Lead>The module.</Lead>Since installing your module should be
            simple, we recommend one of these approaches:
          </p>
          <ul>
            <li>A Sitecore module package (.zip).</li>
            <li>
              A Sitecore web deploy package (.scwdp.zip) with an automated
              install.
            </li>
            <li>
              A simple Visual Studio deploy with SCS or Unicorn sync. Please do
              not require Sitecore Rocks or TDS to build and deploy the
              solution. Any of the judges or community members reviewing your
              solution may not have those tools installed.
            </li>
          </ul>
          <p>
            <Lead>Code.</Lead>Notwithstanding the fact that value full
            creativity in your submission, we are going to be judgy here. We are
            judges, after all. Once your code is pushed to GitHub, we will look
            for the following, with no exceptions:
          </p>
          <ul>
            <li>Cleanliness of code.</li>
            <li>Clear documentation.</li>
            <li>Adherence to Sitecore best practices (Helix).</li>
          </ul>
          <p>
            <Lead>Documentation.</Lead>The documentation requirements are
            extremely important. If the judges cannot get your Hackathon project
            running, we cannot count it as complete. Here is what we expect,
            pushed to the GitHub repo in the readme:
          </p>
          <ul>
            <li>
              One to two pages of documentation describing your module&apos;s
              purpose, with screenshots of the finished product.
            </li>
            <li>Installation steps, with screenshots where appropriate.</li>
            <li>
              A short YouTube video describing your module&apos;s purpose, setup
              instructions, and how to use it.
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
