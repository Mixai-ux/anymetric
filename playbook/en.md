# The Product Growth Playbook

How we find the metric that is costing you money, fix it and prove the fix worked. For e-commerce and SaaS teams.

## How to use this document

Read chapters 1 to 4 in order: they are one process. Use chapters 5 to 9 when AI is part of your product or your traffic. Chapter 10 is a 90-day plan, followed by a checklist you can print.

Boxes marked "Illustration" use made-up numbers to show the method. They are not client results. Boxes marked "Data" have a source, and the number in brackets leads to the list on the last page. We checked every source in December 2026.

## 1. Choose a metric that cannot lie to you

Most growth problems start with a metric that looks healthy while the business gets weaker. Orders, rides, bookings and sign-ups all go up when you spend more on acquisition, even if nobody comes back.

**The test.** Ask one question about your main metric: can new users alone push it up without ever returning? If yes, it measures spending, not value.

| Instead of | Track |
| --- | --- |
| Orders per week | Customers with a second order within 90 days |
| Sign-ups | Accounts that reached first value and came back in week two |
| Bookings | Guests who booked again within a year |
| Messages sent to the AI assistant | People who solved a task with it and used it again |

Choose the window from your own purchase cycle. Ninety days suits cosmetics and is wrong for furniture.

**Watch the warning signs in order.** Satisfaction usually drops first, then repeat use, then the cost of acquiring a customer goes up. The headline metric is the last to move. If you only look at the headline, you learn about the problem when it is already expensive.

**Do not trust ratings alone.** People who had a bad experience often leave without writing. Read the one and two star reviews and the support tickets every month, and compare them with repeat use.

> **Data.** In 2025 Google blocked or removed 292 million Maps reviews that broke its rules [7]. A rating is a signal to check, not proof of loyalty.

## 2. Build a metric tree

A metric tree links daily work to money. Keep it on one page.

1. **Top** Revenue or margin for a period.
2. **Second level** Buyers × orders per buyer × average order value.
3. **Third level** What moves each part: visits, step-by-step conversion, repeat rate, discount share.
4. **Fourth level** What a team can change this month: a page, a flow, a message, a price rule.

Every item in the roadmap must point to one branch. If it points to none, it is a request, not a priority.

> **Illustration.** A shop has 100,000 visits a month, 2% conversion and an average order of €50. That is 2,000 orders and €100,000. Raising conversion to 2.2% adds €10,000 a month. Raising visits by 10% adds the same amount, but you pay for it again every month. This is why we look at conversion and repeat purchase before traffic.

## 3. Find the leak

Before you improve a funnel, check that you can see it. Three kinds of problem hide leaks.

**Process problem: nobody owns the total.** Onboarding belongs to one team, the paywall to another, settings to whoever shipped last. Each has its own event names. Name one owner for the whole funnel.

**Definition problem: one word, three numbers.** "New user" can mean an install, a first open or a first login. Pick one definition, write it down, and track the gap between the others as its own number instead of trying to reconcile them.

**Plumbing problem: the data sits in different places.** A payment or paywall tool often draws the screen, so the view is recorded in its dashboard and not in your funnel. Send your own event when the screen appears. Record it when the person can see it, not when the code loads, or you will count screens nobody saw.

**Then walk the journey.** Buy from yourself on a cheap phone with a slow connection. Try a wrong card number, an expired promo code and a return. Write down every place where you hesitated.

| Step | Question to answer |
| --- | --- |
| Arrival | Does the page answer the question that brought the visitor? |
| Catalog and search | Can they find the item in two attempts? |
| Product page | Are price, delivery, stock and returns visible without scrolling back? |
| Cart and checkout | Which field or payment method causes most exits? |
| After purchase | What reason do they have to come back? |

> **Data.** Baymard asked US shoppers why they left a purchase. Leaving out those who were only browsing, 40% blamed extra costs such as delivery, tax and fees, and 20% blamed slow delivery [3]. Show the full price early.

## 4. Rank, ship, verify

**Rank.** For each problem write four things: the evidence, the money at stake, the effort and how sure you are. Start with what is certain and cheap. A long list without evidence is an opinion.

**Write a one-paragraph card before you build.**

- We saw: the fact and its source.
- We believe: the cause.
- We will change: one thing.
- We expect: which metric moves, by how much, by when.
- We will stop if: the result that proves us wrong.

**Verify honestly.**

- Record the baseline before you start, from the same source you will use later.
- Run a split test if you have enough orders. Work out the sample size first and do not stop early because the chart looks good.
- With little traffic, compare the same weekdays before and after, and write down what else changed: a sale, a holiday, a campaign.
- Check a guardrail metric, such as returns, margin or complaints. A discount can raise conversion and lower profit.

A change that failed and is written down is worth more than a change that worked and nobody knows why.

## 5. Be found in AI answers

Shoppers now ask an assistant first and often finish on a search engine, a marketplace or your site. The assistant shapes the choice, but your analytics shows a branded search or a direct visit. So measure both sides.

> **Data.** On Cyber Monday 2026, visits from AI assistants to US shops converted 72% better than other visits. A year earlier the gap was 17% [1]. Adobe does not say how big this traffic is. In a Similarweb study of US desktop users, 56% of visits after an AI recommendation arrived through search [2], so reports show them as ordinary search.

**What to fix on the site**

- Put the direct answer first, then the details and the proof.
- One product, one name, one price, one address. Duplicate pages and old prices are what assistants repeat.
- Keep price, stock, delivery and returns the same on the page, in the structured data and in your product feeds.
- Mark up only what a visitor can see.
- Decide which AI crawlers you allow, and write down why.

**How to measure**

1. **Fix a list of questions** 20 to 50 that real buyers ask, including the hard ones: cheapest option, comparison with a rival, older model.
2. **Ask them on a schedule** In several assistants, more than once, because answers vary.
3. **Record four things** Were you named, were you linked, was the fact right, who else was named.
4. **Compare with your own data** Branded search, direct visits and visits from assistants over the same period.

Track wrong facts separately from missing mentions. A wrong price is something you can fix this week. Nobody can promise you a place in the answer.

## 6. Get ready for shopping agents

Assistants are moving from advice to buying. In October 2026 Google began rolling out Universal Cart in the US. The shopper can pay there or move the cart to the shop's own site, and the shop stays the seller [4].

> **Data.** Paying inside a chat is not a proven habit yet. Walmart said purchases inside ChatGPT converted at one third of the rate of clicks to its own site, and OpenAI scaled the feature back in March 2026 [5].

**What this means.** Choosing moves to assistants faster than paying. Prepare product data first and checkout second.

**Do first**

- Keep one source for price, stock, delivery and returns, and update it the moment something changes.
- Fill in the product feed completely: product codes, variants, sizes, materials, photos.
- Say who the product suits and who it does not suit. Agents look for this when they compare.
- Put delivery and return rules in plain text, not in a picture or a PDF.
- Once a month, ask an assistant to find your product and put it in the cart. Write down where it stops.

**Measure separately:** feed errors, orders from assistants, returns on those orders and their margin.

**Do not rush.** Outside the US, payment inside assistants may not be open to you yet. Clean product data pays back anyway, because search, ads and marketplaces use the same feed.

## 7. Measure AI quality without theatre

An AI feature can have an excellent quality score and still fail its users. The usual reason: quality is measured only on the questions the system chose to answer.

> **Illustration.** Users ask 1,000 questions. The assistant declines 400 and answers 600, of which 570 are right. The report says 95% correct. The user's view is 570 out of 1,000, or 57%.

**Always report three numbers together**

- Answer rate: the share of questions that got an answer.
- Accuracy: the share of answers that were right.
- Confident errors: the share that sounded sure and were wrong.

**Build the test set from real life.** Include refusals, unclear questions, spelling mistakes and rare cases, not only successful chats. Set the launch threshold before you build.

**Look at four layers, top to bottom**

| Layer | What it tells you | Example measure |
| --- | --- | --- |
| UX | Could the person use it? | Task completed, time to finish |
| PX | Did the product get better for them? | Repeat use, churn |
| AiX | Was the AI good? | Answer rate, accuracy, confident errors |
| OPS | Can we afford and run it? | Cost per solved task, response time, failures |

If AiX goes up and PX does not, you improved the test, not the product.

> **Data.** LangChain surveyed 1,340 people who build agents. Quality was the most common barrier to launch, named by 32%. 89% can see what their agent does, but only 52% test it on prepared examples [6].

## 8. Build agents that finish the job

A language model alone cannot book, refund or update anything. What makes an agent work is the system around the model, often called the harness. Teams argue about which model to buy, while many failures come from the harness.

> **Data.** Gartner expects more than 40% of agent projects to be cancelled by the end of 2027 because of cost, unclear value and weak risk control [9]. This is a forecast from June 2025, not a measurement.

**What the harness needs**

- A clear task and a definition of done.
- Tools with the smallest rights that do the job.
- The right context: what the agent needs for this step, and nothing else.
- Memory of what it has already done.
- Checks after every step, made by code where possible.
- A person who approves anything expensive or impossible to undo.
- A log you can read when something goes wrong.

**Example: the inbox agent.** Version one reads mail and drafts replies. A person sends them. When drafts go out unchanged most of the time, let it send the simplest type alone. Add the next type only after the first is stable.

**Example: the metric watch.** Every morning the agent compares key metrics with the usual range for that weekday. If one is outside, it checks releases, campaigns and tracking changes, and writes a short note with links. It does not change anything. A person decides.

**Before you automate, ask**

1. **Is the process stable?** Automating chaos gives faster chaos.
2. **Can we check the result?** If not, keep a person in the loop.
3. **What does one error cost?** Start where an error is cheap.
4. **What does one task cost today?** You will need this number in the next chapter.

## 9. Know what AI costs

The price of one request looks tiny. The real cost includes failed answers, repeat attempts and the people who fix them.

> **Data.** 98% of teams in the FinOps Foundation survey now manage AI spending. Two years earlier it was 31% [8].

**Count the cost of a finished task.** Add model and tool fees, checking time and the cost of handing cases to people. Divide by the number of tasks solved correctly.

> **Illustration.** 1,000 questions cost €0.05 each in model fees: €50. The assistant solves 570. The other 430 go to people at €4 each: €1,720. The total is €1,770, and the model is less than 3% of it. Solving 100 more questions saves €400. Halving the model price saves €25.

**Rules that keep the bill under control**

- Use the cheapest model that passes your test set, and test again when you change it.
- Set a limit per task and per month, with an alert before the limit.
- Give each AI feature one owner who answers for cost and result together.
- Write down when you will switch the feature off.

## 10. The first 90 days

| Weeks | Work | Result |
| --- | --- | --- |
| 1 to 2 | Agree the metric and definitions, check the tracking, walk the journey | Baseline and ranked list of problems |
| 3 to 4 | Fix what is cheap and certain | First changes live |
| 5 to 8 | Two or three larger changes, each with its card | Verified results, including failures |
| 9 to 10 | Repeat purchase, product data and AI visibility | Second loop started |
| 11 to 12 | Review the tree, drop what does not work | Plan for the next quarter |

Hold one short meeting a week with three questions: what moved, what did we learn, what do we stop.

## Checklist

- Our main metric cannot be raised by new users alone.
- Every metric has one written definition and one owner.
- The funnel is visible in one place, from arrival to repeat purchase.
- We bought from ourselves on a phone this month.
- Every roadmap item points to a branch of the metric tree.
- Every change has a baseline, an expected result and a stop rule.
- Price, stock and delivery match on the page, in the markup and in the feeds.
- We ask AI assistants the same list of questions on a schedule.
- An assistant can find our product, its price and its delivery terms.
- AI quality is reported with the answer rate.
- We know what one solved AI task costs.
- An agent cannot spend money or delete data without a person.

## Want a second pair of eyes?

Send us one metric you want to move. A senior product manager replies within 48 hours with a direct analysis, free of charge: anymetric.ai

## Sources and limits

All sources were checked in December 2026. Most of the data comes from the US, so expect different numbers in your market. Adobe, Similarweb, LangChain and Baymard sell products or services on the topics they study.

[[SOURCES]]
