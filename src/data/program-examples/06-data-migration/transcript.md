Turn 1. User:
Use Frame Free in this PDF. Ask me one question at a time. Two energy retailers have merged, and we're moving both customer bases onto one billing platform. I lead the data working group. The program wants a decision next week on whether we cleanse the data in each source system before migration, or in the transformation layer during migration.

Turn 2. Assistant:
Here's what I have. You lead the data working group, and the decision is whether to cleanse in each source system before migration or in the transformation layer during migration. The trigger is that the program wants an answer next week.

If that choice disappeared tomorrow, what larger question would still be sitting there?

Turn 3. User:
The larger question would be how we get both customer bases onto the new billing platform with data we can trust, without holding up the migration. That is really what the program is asking me for.

Turn 4. Assistant:
So the underlying question is how to get both customer bases onto the new billing platform "with data we can trust, without holding up the migration." That's the outcome the program is asking you for.

Right now the choice is framed as cleansing in the source systems or in the transformation layer. Which genuine third path have you not been treating as real, including keeping the current position?

Turn 5. User:
The only other path I can think of is a split: handle the concession details at source, since the customer has to confirm those, and cleanse the rest in the transformation layer. I haven't tested that, and keeping the current position isn't really an option because the failures are already showing up in the trial extract.

Turn 6. Assistant:
The third path is a split: handle the concession details at source, "since the customer has to confirm those," and cleanse the rest in the transformation layer. You haven't tested it, and keeping the current position is ruled out because the failures are already showing in the trial extract.

Which single belief would change the decision if it proved wrong? Finish this sentence: "This decision makes sense provided that ..."

Turn 7. User:
This decision makes sense provided that the transformation layer can apply any rule we need. I believe it can, but I haven't checked that.

Turn 8. Assistant:
The load-bearing assumption is that "the transformation layer can apply any rule we need." You believe it, but you haven't checked, and "any rule" is a strong claim.

Which deadlines, budgets or stakeholder positions are you treating as fixed, and which of them have actually been verified rather than assumed?

Turn 9. User:
Two things I treat as fixed and have checked: both source systems are switched off three months after migration, and concession details must be confirmed by the customer, not inferred. The one I haven't checked is that the transformation layer can apply any rule we need. The 14 weeks for source cleansing is the source teams' estimate, and the decision is due at the design authority next week.

Turn 10. Assistant:
Two constraints are verified: both source systems switch off three months after migration, and customers must confirm concession details. Unchecked: whether the transformation layer can apply "any rule we need." The 14 weeks is the source teams' estimate, and the design authority meets next week.

Across everything you've told me, which material claims are GIVEN, DERIVED, INFERRED or UNKNOWN? Keep any approximation inside the claim.

Turn 11. User:
Given from the trial extract: 410,000 accounts at Retailer A and 260,000 at Retailer B, 6.2% of A and 9.8% of B failing at least one rule, a split of 41% address format, 22% missing concession details and 19% duplicates, and 31,000 customers matched across both. The source switch-off three months after migration and the customer-confirmed concessions are given and checked. The 14 weeks is the source teams' estimate, and that the transformation layer can apply any rule we need is my belief, not checked. Unknown are which retailer's record is correct where a customer appears in both, and who signs off a merged customer record.

Turn 12. Assistant:
Here is your framing handoff. Nothing is ranked or recommended.

**1. Presented decision and trigger**
Cleanse in each source system before migration, or in the transformation layer during migration. The design authority meets next week.

**2. Decision underneath**
How to move both customer bases onto the new billing platform "with data we can trust, without holding up the migration."

**3. Missing third option**
A split: handle concession details at source, since the customer has to confirm them, and cleanse the rest in the transformation layer. It is untested. Keeping the current position is ruled out because failures already show in the trial extract.

**4. Load-bearing assumption**
This decision makes sense provided that the transformation layer can apply any rule we need.

**5. Untested constraints**
- Both source systems switch off three months after migration: VERIFIED
- Concession details must be confirmed by the customer, not inferred: VERIFIED
- 14 weeks for source cleansing, the source teams' estimate: ASSUMED
- Decision due at the design authority next week: ASSUMED (you did not say it has been tested)

**6. Evidence map**
- GIVEN: 410,000 accounts at Retailer A and 260,000 at B
- GIVEN: 6.2% of A and 9.8% of B fail at least one rule
- GIVEN: failures split 41% address format, 22% missing concession details, 19% duplicates
- GIVEN: 31,000 customers matched across both
- DERIVED: about 25,400 failing accounts at A and about 25,500 at B, roughly 50,900 in total
- INFERRED: the 41/22/19 split is a share of failing accounts, though its base was not stated
- UNKNOWN: whether the transformation layer can apply any rule we need (your belief, not checked)
- UNKNOWN: which retailer's record is correct where a customer appears in both
- UNKNOWN: who signs off a merged customer record

**7. Reframed decision and evidence gap**
Reframed: where each failure type should be cleansed, given what the transformation layer can actually do and who owns a merged customer record.

Single evidence gap to verify next: whether the transformation layer can apply the rules the trial-extract failures require.

Framing prepares the decision; it does not make it.

