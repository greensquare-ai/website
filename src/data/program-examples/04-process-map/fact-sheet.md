# Fact sheet 04: Cargo release on a shared platform

Capability shown: process mapping. Fictional. Written before the run and frozen.

## Opening message
Use Frame Free in this PDF. Ask me one question at a time. I lead the operations working group for our port's move from email to a shared platform for import cargo release. Shipping lines, the terminal, customs brokers and transport companies all sit on the group. I need the group to approve the future-state process map so the build can start.

## Decision owner and due date
Operations working group lead, employed by the terminal operator. Map approval is on the agenda of the working group meeting in two weeks. The build is due to start the month after.

## Presented choice
Approve the future-state process map as drafted, or send it back for another round of workshops.

## Trigger
The platform vendor needs a signed-off process map before it starts the build. The steering committee has set the build start date.

## Known facts
- About 1,900 import containers are released each week. Release notices arrive by email from 11 shipping lines.
- The draft future-state map has nine steps, from vessel arrival to gate-out, with one swim lane per party.
- Three workshops have been held. Two of the 11 shipping lines attended all three.
- Terminal data shows that 28% of releases last quarter had at least one amendment or hold.
- Transport companies report an average wait of 3.5 hours between release notice and booking a pickup slot.

## Constraints as the owner believes them
- The build cannot start without an approved map. [checked]
- Every party must approve the map. [not checked]
- Exceptions can be handled outside the platform in phase one. [not checked]

## Explicit unknowns
- How each shipping line handles amendments and holds today.
- Who triggers the release of a hold.

## Background the owner would mention only if asked
- Holds are usually customs or biosecurity holds. Lines and brokers phone the terminal to clear them.
- The draft map has one exception box, labelled "manual handling".
- The working group's terms of reference say decisions are made by majority.

## Hidden framing issue (for the record only; the owner must never volunteer it)
The map covers the clean path, but 28% of releases carry an exception, and exceptions drive the waiting time that the platform is meant to fix. The decision underneath is who owns each exception and its handoff, and whether the clean path is right matters less. A credible third path is to approve the clean path for build now and run a targeted exceptions session with the lines that raise most amendments.
