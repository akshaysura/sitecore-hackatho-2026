import Link from "next/link";
import { Lead } from "../Lead";
import { YearSection } from "../YearSection";
import type { YearContent } from "../YearContent";

// 2014, the outlier. No winners file: the results are ranked prose, preserved
// verbatim, including the discrepancy that Heisenberg outscored the declared
// winner and the source's own contradiction over who judged. Not award
// components.
export const content2014: YearContent = {
  badge: "January 2014",
  title: "First ever Sitecore Hackathon",
  intro: (
    <p>
      NTT DATA is sponsoring the first ever Sitecore Hackathon. Teams that have
      signed up by 6 pm EST on January 21, 2014 have the opportunity to take
      part. Eligible teams will have 24 hours to build and submit a Sitecore
      module that best implements the idea for the Hackathon, as determined by
      our panel of judges. The window runs from Friday January 24th 2014 at 8 PM
      EST to Saturday January 25th 2014 at 8 PM EST. The idea will be announced
      an hour before the Hackathon starts on January 24th.
    </p>
  ),
  build: (
    <>
      <YearSection title="The idea">
        <div className="year-prose">
          <p>
            Best Authoring Experience Enhancement Module (Content Editor or
            Media Library).
          </p>
        </div>
      </YearSection>
      <YearSection title="Ideas suggested for the hackathon">
        <div className="year-prose">
          <ul>
            <li>Best Content or Blog Syndication Module</li>
            <li>Best Authoring Experience Improvement Module</li>
            <li>Best Sitecore User Control</li>
            <li>Best End User Widget</li>
            <li>
              Best Marketing Module, improving the way Sitecore is demonstrated
              to potential customers
            </li>
            <li>
              Best Media Framework Integration Module (we already have
              Brightcove and Ooyala, so what about Azure Media and Amazon Simple
              Storage Service, S3)
            </li>
            <li>Best Integration of User Generated Content</li>
            <li>Best Solution of Reliable Time Based Scheduled Tasks</li>
            <li>Coolest Module using Item Buckets</li>
            <li>Best use of SPEAK</li>
            <li>Best Sitecore Rocks Plugin</li>
            <li>
              Open source API for sharing personalization info between sites
              without compromising PII
            </li>
            <li>A Sitecore plug-in/tool to help with WCAG 2.0 AA compliance</li>
            <li>Best Developer Productivity Tool</li>
            <li>Best Chat Module</li>
            <li>Best Media Library Enhancement</li>
            <li>Index non Sitecore content in SC 7.x</li>
            <li>Best extension to the Page Editor</li>
            <li>Best use of the Sitecore Web API</li>
            <li>Sitecore Review or Rating Module</li>
            <li>Sitecore WebForms Kickstarter</li>
            <li>Best new Sitecore field</li>
            <li>Best content import module, a GUI with an extendable API</li>
          </ul>
        </div>
      </YearSection>
    </>
  ),
  results: (
    <>
      <YearSection title="How we judged">
        <div className="year-prose">
          <p>
            Three judges experienced with Sitecore judged all submissions:
            Pieter Brinkman (Sitecore), the CMS Product Team (Sitecore), and
            Katherine Lee (NTT DATA). Each judge awarded each team points
            against four criteria.
          </p>
          <ul>
            <li>
              Quality of code, up to 10 points, for cleanliness of code,
              commenting, code structure, and following standard coding
              standards and naming conventions.
            </li>
            <li>
              Creativity, up to 10 points. Is this solution unique? Did the team
              give us a diamond in the rough or a quality diamond?
            </li>
            <li>Performance, up to 5 points. Does the module work swiftly?</li>
            <li>
              Ease of install and config, up to 5 points. Does the module
              provide adequate instructions for the person installing it, and
              how easy is it to install and configure?
            </li>
          </ul>
          <p>The winner is picked on overall scores from all three judges.</p>
        </div>
      </YearSection>
      <YearSection title="Results" id="results">
        <div className="year-prose">
          <p>
            The hackathon was judged by Pieter Brinkman (Sitecore), Tim Ward and
            Alistair Deneys (Sitecore), and Katherine Lee (NTT Data).
          </p>
          <p>The top three teams by score were:</p>
          <ol>
            <li>
              Heisenberg with 77 points (Judge 1: 25, Judge 2: 25, Judge 3: 27).
            </li>
            <li>
              Team Orange with 70 points (Judge 1: 24, Judge 2: 24, Judge 3:
              22), named the winner.
            </li>
            <li>
              Uniques with 68 points (Judge 1: 22, Judge 2: 23, Judge 3: 23).
            </li>
          </ol>
          <p>
            Heisenberg is one of two NTT Data teams that took part, and under
            the rules they cannot win or be awarded any prizes.
          </p>
        </div>
      </YearSection>
      <YearSection title="Modules submitted">
        <div className="year-prose">
          <p>
            <Lead>Grifter Ink.</Lead>The people responsible for approving
            Sitecore workflow items are often managers who do not spend their
            days in the Sitecore Content Editor, and they can be unfamiliar with
            everything it offers. The GrifterInk.SmartWorkflowEmail module lets
            these managers approve content changes without being exposed to the
            whole Content Editor. It allows Content Authors and Sitecore
            Administrators to create a Smart Email Action item under any
            workflow command, with total customization by the author or admin.
          </p>
          <p>
            <Lead>Team Orange.</Lead>Tools for visualizing content dependencies
            within Sitecore, so that when you edit content you can see which
            pages use it.{" "}
            <a
              href="https://github.com/team-orange/sitecore-content-usage-tools"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub project
            </a>
            .
          </p>
          <p>
            <Lead>Team Admin/B.</Lead>Added an Add Item button to the Sitecore
            Multilist field, so an author can create related content without
            searching the content tree for the right location. When the author
            clicks Add This, the module presents a control to enter an item name
            and select an item type from a dropdown populated from Insert
            Options. The new item is created in the field&apos;s data source
            location and opened in a nested tab for further editing.
          </p>
          <p>
            <Lead>Team Awesome.</Lead>A chat application for use inside the
            content editor, to help editors collaborate while they produce
            content. It broadcasts messages between editors in a SPEAK
            application using SignalR, and opens from an icon in the tray. When
            a message arrives, the application shows a notification with the
            message in the content editor even when the app is not running.
          </p>
          <p>
            <Lead>The Dream Corps.</Lead>Our entry was an attempt at a feature
            several clients have asked for over the years: letting content
            editors download a spreadsheet of Sitecore items in CSV format, edit
            them as a group, and upload them back to Sitecore. The proof of
            concept lets an editor select a set of items from a specific
            template, choose the fields to download, and download all items
            under /sitecore/content of that template type to CSV. The file can
            then be edited and uploaded back to update the items. The concept
            was to let users upload an entire site of content via CSV, which
            could speed up work like content entry where clients often already
            have their data in spreadsheets.
          </p>
          <p>
            <Lead>Team General Direction.</Lead>The concept is to let workflows
            notify editors in real time. The notifications appear within
            Sitecore or as a tray notification on the Windows desktop. To do
            this we built a workflow action, a Sitecore application, and a WPF
            tray notification app.
          </p>
          <p>
            <Lead>Team Heisenberg.</Lead>Workflow improvements: a SPEAK
            application that maps items to users based on the last person to
            move the item through workflow within a time frame. A custom search
            view on the Bucket Pane shows the user workflow history for each
            item searched. Validation on approve ensures the datasources of
            renderings for the current item are all in a final state, and a
            warning message on items whose datasources are not final lets the
            user navigate to them and update them. A pipeline intercepts
            workflow comment output to create links to bug tracking software. A
            new facet for the Bucket Pane lets users filter by an item&apos;s
            workflow state.{" "}
            <a
              href="https://github.com/NTTDATA/Heisenberg"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub project
            </a>
            .
          </p>
          <p>
            <Lead>Uniques.</Lead>The module gives content authors the ability to
            view many different types of references on an item in the Content
            Editor. Through simple providers and configuration it is highly
            extendable.{" "}
            <a
              href="https://github.com/unic/SitecoreReferenception"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub project
            </a>{" "}
            and{" "}
            <a
              href="http://marketplace.sitecore.net/en/Modules/Referenception.aspx"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sitecore Marketplace
            </a>
            .
          </p>
          <p>
            <Lead>3PT.</Lead>Sitecore Super Search and Replace: our entry lets
            content editors run an advanced search for content items and export
            them in XML format to be edited en masse in tools like Microsoft
            Excel, then re-imported into Sitecore. We plan to extend this so
            advanced find and replace works directly within the Sitecore client.
          </p>
        </div>
      </YearSection>
    </>
  ),
  requirements: (
    <YearSection title="Entry requirements">
      <div className="year-prose">
        <p>
          Eligible teams must consist of at least three contributing code
          members, and teams must sign up by 6 pm EST on January 21, 2014.
        </p>
        <p>
          Eligible teams will be given access to DropBox folders for code
          submission. The date and time stamp on DropBox will be used as the
          official submission time. For consideration, a team&apos;s submission
          must be uploaded by 8 PM EST on January 25th, 2014. The module should
          be compatible with the latest version of Sitecore 7.1. Teams should
          submit the code, the installable package, and any documentation that
          explains the package. See the{" "}
          <Link href="/official-rules/">Official Rules</Link> for full details.
        </p>
      </div>
    </YearSection>
  ),
  prizes: (
    <YearSection title="Prizes">
      <div className="year-prose">
        <p>
          Yes, there are prizes. The winning team receives a $100 Amazon gift
          card per team member, for a total of $300 per team. The Amazon gift
          cards are emailed to the addresses on file no later than 10 days after
          the winning team is announced. No purchase necessary. See the{" "}
          <Link href="/official-rules/">Official Rules</Link> for complete
          details, including judging criteria and prize details.
        </p>
      </div>
    </YearSection>
  ),
};
