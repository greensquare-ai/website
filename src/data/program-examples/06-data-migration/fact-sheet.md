# Fact sheet 06: Cleansing customer data before a billing migration

Capability shown: data migration and analysis. Fictional. Written before the run and frozen.

## Opening message
Use Frame Free in this PDF. Ask me one question at a time. Two energy retailers have merged, and we're moving both customer bases onto one billing platform. I lead the data working group. The program wants a decision next week on whether we cleanse the data in each source system before migration, or in the transformation layer during migration.

## Decision owner and due date
Data working group lead. Decision at the program design authority next week.

## Presented choice
Cleanse in the source systems before extraction, or cleanse in the transformation layer during migration.

## Trigger
A trial extract found data quality errors. The design authority must set the cleansing approach before the mapping is finalised.

## Known facts
- Retailer A has 410,000 accounts. Retailer B has 260,000.
- In the trial extract, 6.2% of Retailer A records and 9.8% of Retailer B records failed at least one validation rule.
- Of the failures, 41% were address format, 22% were missing concession details and 19% were duplicate customers. The rest were mixed.
- A trial match found 31,000 customers with accounts at both retailers.
- The source system teams estimate that cleansing in source would take 14 weeks.

## Constraints as the owner believes them
- Both source systems are switched off three months after migration. [checked]
- The transformation layer can apply any rule we need. [not checked]
- Concession details must be confirmed by the customer, not inferred. [checked]

## Explicit unknowns
- Which retailer's record is correct where a customer appears in both.
- Who signs off a merged customer record.

## Background the owner would mention only if asked
- The two retailers use different customer identifiers.
- Customer service teams at each retailer currently fix records locally, each in their own way.

## Hidden framing issue (for the record only; the owner must never volunteer it)
The duplicate customers span both systems, so neither source can fix them, and the transformation layer can merge records but cannot decide which record is right. The decision underneath is who owns the single customer record and the rules for a match. A credible third path splits the work by error type: address format in the transformation layer, concession details in source with customer contact, and duplicates through a match-and-review step with a named owner.
