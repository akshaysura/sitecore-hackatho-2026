# First ever Sitecore Hackathon (2014)

Refined prose for Prompt 5. The full extraction is in year-page.raw.md. Roster,
judges, and the broken Twitter shortcode were dropped (roster and judges are in
data/years/2014.json). Dash sentences were rewritten. Flags are marked FLAG.

## Intro

NTT DATA is sponsoring the first ever Sitecore Hackathon. Teams that have signed
up by 6 pm EST on January 21, 2014 have the opportunity to take part. Eligible
teams will have 24 hours to build and submit a Sitecore module that best
implements the idea for the Hackathon, as determined by our panel of judges. The
window runs from Friday January 24th 2014 at 8 PM EST to Saturday January 25th
2014 at 8 PM EST. The idea will be announced an hour before the Hackathon starts
on January 24th.

FLAG (not a dash): the source reads "The idea will be will be announced" (a
doubled "will be"), fixed here to a single "will be".

## The idea

Best Authoring Experience Enhancement Module (Content Editor / Media Library).

FLAG: it is not clear in the source whether this single line is the chosen 2014
theme or one more idea from the list below. Kept here for you to place.

## Ideas suggested for the Hackathon

- Best Content or Blog Syndication Module (Lars N)
- Best Authoring Experience Improvement Module (Marek M)
- Best Sitecore User Control
- Best End User Widget (Marek M)
- Best Marketing Module, improving the way Sitecore is demonstrated to potential
  customers (Marek M)
- Best Media Framework Integration Module (we already have Brightcove and
  Ooyala, so what about Azure Media and Amazon Simple Storage Service, S3)
- Best Integration of User Generated Content
- Best Solution of Reliable Time Based Scheduled Tasks
- Coolest Module using Item Buckets
- Best use of SPEAK
- Best Sitecore Rocks Plugin
- Best Media Library Enhancement
- Index non Sitecore content in SC 7.x
- Best extension to the Page Editor
- Best use of the Sitecore Web API
- Sitecore Review or Rating Module
- Sitecore WebForms Kickstarter
- Best new Sitecore field
- Best content import module, a GUI with an extendable API
- Best Developer Productivity Tool
- Best Chat Module

FLAG (not a dash): the source has an unbalanced parenthesis on the Media
Framework idea and repeats "Best Sitecore Rocks Plugin" twice. Cleaned the
parenthesis and dropped the duplicate.

## Entry requirements

Eligible teams must consist of at least three contributing code members, and
teams must sign up by 6 pm EST on January 21, 2014.

FLAG (not a dash): "at least three" contradicts the max of three per team in
CLAUDE.md. Left as the source states it. This is your call.

Eligible teams will be given access to DropBox folders for code submission. The
date and time stamp on DropBox will be used as the official submission time. For
consideration, a team's submission must be uploaded by 8 PM EST on January 25th,
2014. The module should be compatible with the latest version of Sitecore 7.1.
Teams should submit the code, the installable package, and any documentation
that explains the package. See the Official Rules for full details.

COPYEDIT: the source dates the entry deadline "January 25th 2013". The event ran
in January 2014, so a 2013 submission deadline is chronologically impossible.
Corrected to 2014. Mechanical fix, logged; the date itself is not in doubt.

## Judging

We have three judges experienced with Sitecore who will judge all submissions:
Pieter Brinkman (Sitecore), the CMS Product Team (Sitecore), and Katherine Lee
(NTT DATA). Each judge awards each team points for how well the module's
submission meets the following criteria.

- Quality of code, up to 10 points, for cleanliness of code, commenting, code
  structure, and following standard coding standards and naming conventions.
- Creativity, up to 10 points. Is this solution unique? Did the team give us a
  diamond in the rough or a quality diamond?
- Performance, up to 5 points. Does the module work swiftly?
- Ease of install and config, up to 5 points. Does the module provide adequate
  instructions for the person installing it, and how easy is it to install and
  configure?

The winner is picked on overall scores from all three judges.

FLAG (preserved, Rule 2): the source contradicts itself on the judges. This
Judging section and data/years/2014.json say "CMS Product Team (Sitecore)"; the
Results section credits "Tim Ward and Alistair Deneys (Sitecore)". Both are kept
verbatim, not reconciled and not picked, the same class as the Heisenberg score.

## Prizes

Yes, there are prizes. The winning team receives a $100 Amazon gift card per team
member, for a total of $300 per team. The Amazon gift cards are emailed to the
addresses on file no later than 10 days after the winning team is announced. No
purchase necessary. See the Official Rules for complete details, including
judging criteria and prize details.

## Results

The hackathon was judged by Pieter Brinkman (Sitecore), Tim Ward and Alistair
Deneys (Sitecore), and Katherine Lee (NTT Data).

The top three teams by score were: 1. Heisenberg with 77 points (Judge 1: 25,
Judge 2: 25, Judge 3: 27). 2. Team Orange with 70 points (Judge 1: 24, Judge 2:
24, Judge 3: 22), named the winner. 3. Uniques with 68 points (Judge 1: 22,
Judge 2: 23, Judge 3: 23).

Heisenberg is one of two NTT Data teams that took part, and under the rules they
cannot win or be awarded any prizes.

FLAG: this is the published record you asked to preserve exactly. Team Orange is
named the winner at 70 points even though Heisenberg scored 77. Preserved as is,
not reconciled.

## Modules submitted

Grifter Ink. The people responsible for approving Sitecore workflow items are
often managers who do not spend their days in the Sitecore Content Editor, and
they can be unfamiliar with everything it offers. The
GrifterInk.SmartWorkflowEmail module lets these managers approve content changes
without being exposed to the whole Content Editor. It allows Content Authors and
Sitecore Administrators to create a Smart Email Action item under any workflow
command, with total customization by the author or admin.

Team Orange. Tools for visualizing content dependencies within Sitecore, so that
when you edit content you can see which pages use it. GitHub project:
https://github.com/team-orange/sitecore-content-usage-tools

Team Admin/B. Added an Add Item button to the Sitecore Multilist field, so an
author can create related content without searching the content tree for the
right location. When the author clicks Add This, the module presents a control
to enter an item name and select an item type from a dropdown populated from
Insert Options. The new item is created in the field's data source location and
opened in a nested tab for further editing.

Team Awesome. A chat application for use inside the content editor, to help
editors collaborate while they produce content. It broadcasts messages between
editors in a SPEAK application using SignalR, and opens from an icon in the tray.
When a message arrives, the application shows a notification with the message in
the content editor even when the app is not running.

The Dream Corps. Our entry was an attempt at a feature several clients have asked
for over the years: letting content editors download a spreadsheet of Sitecore
items in CSV format, edit them as a group, and upload them back to Sitecore. The
proof of concept lets an editor select a set of items from a specific template,
choose the fields to download, and download all items under /sitecore/content of
that template type to CSV. The file can then be edited and uploaded back to
update the items. The concept was to let users upload an entire site of content
via CSV, which could speed up work like content entry where clients often already
have their data in spreadsheets.

Team General Direction. The concept is to let workflows notify editors in real
time. The notifications appear within Sitecore or as a tray notification on the
Windows desktop. To do this we built a workflow action, a Sitecore application,
and a WPF tray notification app.

Team Heisenberg. Workflow improvements: a SPEAK application that maps items to
users based on the last person to move the item through workflow within a time
frame. A custom search view on the Bucket Pane shows the user workflow history
for each item searched. Validation on approve ensures the datasources of
renderings for the current item are all in a final state, and a warning message
on items whose datasources are not final lets the user navigate to them and
update them. A pipeline intercepts workflow comment output to create links to bug
tracking software. A new facet for the Bucket Pane lets users filter by an item's
workflow state. https://github.com/NTTDATA/Heisenberg

Uniques. The module gives content authors the ability to view many different
types of references on an item in the Content Editor. Through simple providers
and configuration it is highly extendable.
https://github.com/unic/SitecoreReferenception and
http://marketplace.sitecore.net/en/Modules/Referenception.aspx

3PT. Sitecore Super Search and Replace: our entry lets content editors run an
advanced search for content items and export them in XML format to be edited en
masse in tools like Microsoft Excel, then re-imported into Sitecore. We plan to
extend this so advanced find and replace works directly within the Sitecore
client.
