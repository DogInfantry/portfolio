import type { DomainKey } from "./domains";
import type { Figure } from "./figures";
import type { Metric } from "./projects";

/** formal publication metadata; present only for work published at a venue */
export type Publication = {
  venue: string;
  url: string;
  authors: string[];
  date: string;
  abstract: string;
  keywords: string[];
  /** present only where the venue or the author assigned them */
  jel?: string[];
};

export type ResearchDoc = {
  slug: string;
  title: string;
  subtitle: string;
  /** subject area; shares the taxonomy and the colour with projects */
  domain: DomainKey;
  /** honest provenance label shown in the meta line */
  kind: string;
  pages: number;
  sizeMB: string;
  /** optional: falls back to the typographic DocCover when absent */
  cover?: string;
  file: string;
  summary: string;
  publication?: Publication;
  /** headline results, listed on the detail page */
  findings?: string[];
  /** headline numbers, shown on the card and above the summary */
  metrics?: Metric[];
  /** charts; same rule as projects, every number is one already stated here */
  figures?: Figure[];
};

// To publish a new document: drop the PDF in public/research/ and add an entry
// here. A cover PNG in public/research/covers/ is optional; without one the
// entry renders a typographic DocCover instead.
// PPTs: export to PDF first, since browsers cannot render .pptx natively.
export const research: ResearchDoc[] = [
  {
    slug: "bharti-airtel-initiation",
    domain: "equities",
    title: "Bharti Airtel: Initiation of Coverage",
    subtitle:
      "India's best telecom franchise, close to a fair price. Valued part by part, initiated 8 Oct 2026",
    kind: "Independent equity research",
    pages: 15,
    sizeMB: "0.6 MB",
    cover: "/research/covers/bharti-airtel-initiation.png",
    file: "/research/bharti-airtel-initiation.pdf",
    summary:
      "A sell-side style initiation on Bharti Airtel, valued part by part: India mobile, Airtel Africa (79.11% owned), Indus Towers and Bharti Hexacom. The franchise leads Indian telecom on price per customer, margin and returns, but at Rs 1,833 the market already prices India ARPU growth of 9.5% a year to FY31, against 5.7% in the forecast. Three dated outcomes, weighted 30% / 43% / 27%, give a 12-month target of Rs 1,946, 6.2% above the price and inside the HOLD band. Written in the style of the CFA Institute Research Challenge; not an entry, not reviewed by CFA Institute, and not investment advice.",
    metrics: [
      {
        value: "HOLD · Rs 1,946",
        label: "12-month target, 6.2% above the 7 Oct 2026 price",
      },
      { value: "Rs 1,338", label: "DCF by part, 27.0% below the price" },
      {
        value: "7.8%",
        label: "expected total return, including the FY27 dividend",
      },
    ],
    findings: [
      "India mobile is the best franchise in the market. ARPU of Rs 263.9 a month is 22% above Jio's, and in FY26 the segment earned a 60.2% EBITDA margin and 18.7% after tax on its net segment assets, against an India WACC of 9.96%",
      "The price needs more tariff repair than the forecast allows. Run through the model, Rs 1,833 requires India ARPU to grow 9.5% a year to FY31, the equivalent of 1.1 more tariff steps the size of July 2024's. The forecast already includes one repair, 5% in FY28 and 3% in FY29, and grows ARPU 5.7% a year; management guides to 4% or 5% from mix",
      "The rule that changes the call is printed in advance. A Jio Platforms price band midpoint above US$147 bn makes Bharti a BUY; one below US$121 bn takes the target to Rs 1,720, still a HOLD. The Q1 FY28 results, due by 14 Aug 2027, are the second dated test",
      "HOLD holds across the weights. Bear is Rs 1,709 at 30%, base Rs 1,947 at 43%, bull Rs 2,209 at 27%. SELL is out of reach at any pair of weights, and BUY needs a bull weight of 61% with no bear",
      "The gap to the street is the multiple, not the forecast. Consensus from 34 analysts is a Buy at Rs 2,317. FY28E EBITDA sits close to Motilal Oswal's, the only full public forecast, and EPS 8.0% below it",
    ],
    figures: [
      {
        kind: "bars",
        caption:
          "The three outcomes for 7 Oct 2027 against the price, in rupees a share. Each is a multiple of India EBIT tied to a dated event. Weighted, they give the target, 6.2% above the price and inside the HOLD band of -10% to +15%; the base case of Rs 1,947 sits on the target and is left off.",
        source: "Finding 4 and the metrics above; the report's Figure 1",
        data: [
          { label: "Bear, 30%", value: 1709, display: "Rs 1,709" },
          { label: "Price, 7 Oct 2026", value: 1833, display: "Rs 1,833" },
          {
            label: "Target, 12 months",
            value: 1946,
            display: "Rs 1,946",
            emphasis: true,
          },
          { label: "Bull, 27%", value: 2209, display: "Rs 2,209" },
        ],
      },
      {
        kind: "bars",
        caption:
          "Three answers to what a share is worth. The DCF by part, at an India WACC of 9.96%, sits 27.0% below the price and the street sits above it. The gap to the DCF is a view on the cost of capital rather than on the forecast, which is why the target weights dated outcomes instead.",
        source:
          "Metrics above and finding 5; consensus from MarketScreener, 34 analysts, 6 Oct 2026",
        data: [
          { label: "DCF by part, today", value: 1338, display: "Rs 1,338" },
          {
            label: "Target, 12 months",
            value: 1946,
            display: "Rs 1,946",
            emphasis: true,
          },
          { label: "Consensus, 34 analysts", value: 2317, display: "Rs 2,317" },
        ],
      },
    ],
  },
  {
    slug: "nephroplus-initiation",
    domain: "equities",
    title: "NephroPlus: Initiation of Coverage",
    subtitle:
      "India's largest dialysis chain: a growth stock's multiple on prices the government sets",
    kind: "Independent equity research",
    pages: 15,
    sizeMB: "0.6 MB",
    cover: "/research/covers/nephroplus-initiation.png",
    file: "/research/nephroplus-initiation.pdf",
    summary:
      "HOLD, with a 12-month target of Rs 605, 6.8% below the 1 Oct close of Rs 649, on India's largest dialysis chain. The market pays a growth stock's multiple, but 76.5% of patients are on public insurance and published scheme and tender rates reproduce about nine tenths of an Indian session. The network runs 550 clinics for 38,262 patients, with 45% of revenue abroad. Built from clinic-level returns, a DCF, peer multiples and a Monte Carlo; the DCF puts intrinsic value at Rs 365, three outcomes for September 2027 set the target, and the report keeps the two numbers apart. An independent student exercise in the format of the CFA Institute Research Challenge; not investment advice.",
    metrics: [
      {
        value: "HOLD · Rs 605",
        label: "12-month target, 6.8% below the 1 Oct 2026 close",
      },
      { value: "Rs 365", label: "DCF value today, 44% below the price" },
      {
        value: "9.3%",
        label: "after-tax return on a captive clinic, against a 10.9% cost of capital",
      },
    ],
    findings: [
      "Government payers set the price. India realisation went from Rs 1,787 in FY25 to Rs 1,802 in Q1FY27, so the rise in group realisation is mix rather than pricing power",
      "Indian growth barely clears its cost of capital. A captive clinic earns 9.3% after tax against 10.9% and a PPP clinic 2.3%. FY27 free cash flow is Rs 5 cr after acquisitions; on I-Sec's definition, which leaves them out, the report gets Rs 74 cr against I-Sec's Rs 118 cr",
      "Cheap on EBITDA, dear on EBIT. Against six Indian hospital chains the stock trades at 26.2x EV/EBITDA against 30.1x and 44.0x EV/EBIT against 38.7x, with the heaviest depreciation in the set at 9.1% of revenue",
      "The DCF and the target answer different questions. Only 157 of 10,000 Monte Carlo draws reach the price, yet a simple version of the same DCF puts seven listed peers at 17% to 36% of market value, so the gap is partly about the lens. It enters the target once, as the bear case",
      "The rule that changes the call is stated. Bear Rs 405 at 35%, base Rs 660 at 45%, bull Rs 829 at 20%. SELL needs 43% on the bear, and at the 15 Sep price of Rs 735 the call would have been a SELL. Investing.com consensus is Rs 848 from 4 analysts. Q2FY27 results, due by 14 November, are the first test",
    ],
    figures: [
      {
        kind: "bars",
        caption:
          "Where every number sits, in rupees a share. The DCF is intrinsic value today; the three outcomes are for September 2027 and, weighted, give the target, 6.8% below the price and inside the HOLD band of -10% to +15%. The base case sits above the price and the target below it because the bear case carries 35%.",
        source: "The metrics above and findings 4 and 5; the report's Figure 1",
        data: [
          { label: "DCF value, today", value: 365, display: "Rs 365" },
          { label: "Bear, 35%", value: 405, display: "Rs 405" },
          {
            label: "Target, 12 months",
            value: 605,
            display: "Rs 605",
            emphasis: true,
          },
          { label: "Price, 1 Oct 2026", value: 649, display: "Rs 649" },
          { label: "Base, 45%", value: 660, display: "Rs 660" },
          { label: "Bull, 20%", value: 829, display: "Rs 829" },
          { label: "Consensus, 4 analysts", value: 848, display: "Rs 848" },
        ],
      },
    ],
  },
  {
    slug: "india-markets-monthly-oct-2026",
    domain: "macro",
    title: "India Markets Monthly: Bonds Have Stopped Hedging Equities",
    subtitle:
      "October 2026 sample desk note on rates, FX, flows and external funding",
    kind: "Illustrative work sample",
    pages: 14,
    sizeMB: "0.5 MB",
    cover: "/research/covers/india-markets-monthly-oct-2026.png",
    file: "/research/india-markets-monthly-oct-2026.pdf",
    summary:
      "A sample monthly note, written from public data as a bank research desk would write it: Indian bonds have stopped cushioning falls in equities. The correlation of daily returns between the Nifty 50 and the 10 year G-sec index is 0.45 this year against 0.07 in 2025, and the bond index fell on all 5 days since July when the Nifty fell more than 1%. The note covers rates, FX, flows and the balance of payments, sets three oil-led scenarios to March 2027 and ends with five dated range calls for 30 November. The bank is illustrative and the desk forecasts are marked as drafts; not investment research or advice.",
    metrics: [
      {
        value: "0.07 to 0.45",
        label: "Nifty and G-sec return correlation, 2025 to 2026",
      },
      {
        value: "$136.4 bn",
        label: "raised by the RBI swap window, over three times the desk's deficit estimate",
      },
      {
        value: "1.0% / 1.5%",
        label: "FY27 current account deficit, desk against IMF",
      },
    ],
    findings: [
      "Bonds no longer cushion falls in equities. Across the 5 falls since July the Nifty 50 averaged -1.64% a day and the G-sec index -0.41%",
      "The deficit is an oil bill. Outside oil India earns a current account surplus of about $95 bn a year, and each $10 on Brent adds about $14.7 bn. The desk sees 1.0% of GDP for FY27 against the IMF's 1.5%",
      "The RBI is tightening with the rate and with liquidity. The repo rate rose 25 bps to 5.50% on 7 October. The desk expects one more hike, to 5.75% in December, while one year OIS at 6.25% prices more",
      "The balance of payments is funded with borrowed dollars. The swap window's $136.4 bn compares with a base deficit of $42.0 bn, a downside of $74.1 bn, the IMF's $60.9 bn and the 2013 window's $26.0 bn. Net forward sales reached $200.1 bn, 27% of reserves, with repayments running from 2029 to 2031",
      "Oil decides the path to March 2027. Base 55%, upside 20%, downside 25% puts USD/INR at 97.5, 94.5 and 101.5 and the 10 year G-sec at 7.25%, 6.85% and 7.85%",
    ],
    figures: [
      {
        kind: "bars",
        caption:
          "What the RBI's swap window raised to 31 August against the FY27 deficit it has to fund, in US$ bn. The window covers even the desk's downside, which is why the note calls the balance of payments funded, and it does so with borrowed dollars that come due from 2029.",
        source: "Finding 4; the report's slide 11, from RBI and IMF data",
        data: [
          {
            label: "Swap window, to 31 Aug",
            value: 136.4,
            display: "$136.4 bn",
            emphasis: true,
          },
          { label: "Desk downside deficit", value: 74.1, display: "$74.1 bn" },
          { label: "IMF deficit, 1.5% of GDP", value: 60.9, display: "$60.9 bn" },
          { label: "Desk base deficit", value: 42.0, display: "$42.0 bn" },
          { label: "2013 FCNR(B) window", value: 26.0, display: "$26.0 bn" },
        ],
      },
    ],
  },
  {
    slug: "maha-navonmesh-tgc-2026",
    domain: "policy",
    title: "Maha Navonmesh: Wiring Maharashtra's Innovation Money",
    subtitle:
      "One pipeline to test, buy and scale deep tech by 2035, on money already earmarked",
    kind: "The Governance Challenge 2026 · independent entry",
    pages: 53,
    sizeMB: "2.9 MB",
    cover: "/research/covers/maha-navonmesh-tgc-2026.png",
    file: "/research/maha-navonmesh-tgc-2026.pdf",
    summary:
      "A solution deck for The Governance Challenge 2026: Maharashtra earmarks about ₹2,920 Cr a year for innovation, 234 times the ₹12.5 Cr cap on today's Startup Week pilot orders. The proposed mission connects that money into one pipeline with six levers, one per lifecycle stage, run through MSInS and MITRA with no new agency or tax. It costs ₹1,125 Cr a year at full run, 52% of the 0.5% departmental earmark, and is applied to all six challenge sectors. By 1 May 2035 it yields 207 scale orders from 690 field pilots. An 18 page deck is backed by a 34 page evidence annexure with a legal route for Pilot to Purchase, staffing for about 335 live contracts, returns kept in four ledgers that are never added, and a fact check log of ten corrected figures. Budget figures are sourced; model inputs and scores are labelled as assumptions or the author's assessment. Not commissioned, reviewed or endorsed by Samagra or the Government of Maharashtra.",
    metrics: [
      {
        value: "234x",
        label: "the ₹2,920 Cr earmark over the ₹12.5 Cr cap on today's pilot orders",
      },
      {
        value: "₹1,125 Cr",
        label: "proposed yearly cost at full run, 52% of the 0.5% earmark",
      },
      {
        value: "90% / 25%",
        label: "political salience against system capacity, on the Governance Matrix",
      },
    ],
    findings: [
      "The money exists but has no route. The 0.5% departmental rule gives ₹2,155 Cr and the 3.5% district plan share ₹765 Cr, and pilot orders take 0.4% of that pool",
      "State instruments stop short of buying. Across nine instruments since 2025, stage scores out of 18 are Conceive 5, Research 8, Test 4, Fund 7, Adopt 2 and Scale 3, and pilots stop at ₹25 lakh with the next order needing a fresh tender",
      "The state has will without capacity. It scores 90% on political salience and 25% on system capacity, a Shooting Star on Samagra's Governance Matrix, and the six levers move capacity from 3 to 11 points of 12",
      "Pilot to Purchase is the central rule. Phases run to ₹25 lakh, ₹1.5 Cr and ₹25 Cr, with no fresh tender for the last if verified KPIs are met. 300 feasibility awards lead to 30 scale orders a year, 8% to 10% end to end against 58 of 548 (10.6%) at iDEX",
      "The plan is tested against its own limits. With every cost assumption high it runs ₹1,580 Cr, 73% of the earmark. Four of five feasibility tests pass outright; delivery at scale passes only once DGCA and CDSCO agreements are signed",
    ],
    figures: [
      {
        kind: "bars",
        caption:
          "How well nine state instruments cover each lifecycle stage, scored out of 18 from the policy texts. Research and funding are best covered; buying what has been tested scores lowest. The scores measure what the texts say rather than what is spent, and are the author's assessment on a stated rule.",
        source: "Finding 2; the deck's slide 4",
        data: [
          { label: "Conceive", value: 5, display: "5 of 18" },
          { label: "Research", value: 8, display: "8 of 18" },
          { label: "Test", value: 4, display: "4 of 18" },
          { label: "Fund", value: 7, display: "7 of 18" },
          { label: "Adopt", value: 2, display: "2 of 18", emphasis: true },
          { label: "Scale", value: 3, display: "3 of 18" },
        ],
      },
    ],
  },
  {
    slug: "sun-pharma-network-review",
    domain: "product",
    title: "Sun Pharma: Network and Portfolio Review",
    subtitle:
      "Optimise, not shrink, the US generics network, and wait for the tariff text before building in the US",
    kind: "Independent strategy case · public data",
    pages: 24,
    sizeMB: "1.0 MB",
    cover: "/research/covers/sun-pharma-network-review.png",
    file: "/research/sun-pharma-network-review.pdf",
    summary:
      "A 10 page decision deck with an evidence appendix on how Sun Pharma should reset its US generics network before a planned US tariff on imported generics: 100% from August 2028 and 200% from August 2029, still with no implementing text. About $686M of US generic sales are imported and dutiable, and at 200% the duty equals 48% of all US generic sales before any pass through. The recommendation is to prune by molecule rather than by country, prepare exits and transfers now, commit when the tariff text lands, add contract manufacturing only against signed customers, and pay down the $3.5B of Organon debt due in 2028 first. Built from public filings, calls and regulator data only; segment margins, the customs ratio, pass through and probabilities are labelled assumptions with ranges. Not investment advice.",
    metrics: [
      {
        value: "+$122M",
        label: "optimise against defending every site, under the 200% plan",
      },
      {
        value: "48%",
        label: "of US generic sales owed as duty at 200%, before pass through",
      },
      { value: "-$214M", label: "value lost by building US plants now" },
    ],
    findings: [
      "The US decline is lenalidomide, not the base. US sales fell $41M (-8.2%) in Q2 FY27, and the company says sales excluding lenalidomide rose slightly, so the network should be sized on the tariff and the sites rather than the last two quarters",
      "The threat is a tariff on customs value. About $686M of US generic sales are imported, eight Indian sites sit under some form of FDA action, and paying the tariff while passing half on beats an own US line until the rate passes about 150%",
      "Only differentiated products clear a 15% hurdle. 32% of FY30 US generic sales clear it, 70% are kept and repriced, and $212M of FY30 sales in the commodity tail and half the flagged site products are exited",
      "Organon's price and its debt matter more than the network. Organon's own adviser valued it at $6.80 to $13.90 a share against $14 paid, and $3.5B of its debt falls due in 2028, while the network plan needs under 1% of free cash",
      "Optimising pays if a tariff lands and onshoring now loses value. Probability weighted at a 10% WACC, optimise plus contract manufacturing is worth $455M, optimise alone $362M, defend all $302M and onshore now $88M",
    ],
    figures: [
      {
        kind: "bars",
        caption:
          "Net present value of four network options for US generics and contract manufacturing from FY28, probability weighted across three tariff outcomes, in US$ M. Contract manufacturing adds value only once customers are qualified; segment margins, pass through and the tariff chances are the author's assumptions with stated ranges.",
        source: "Finding 5; the deck's page 9",
        data: [
          {
            label: "Optimise + contract manufacturing",
            value: 455,
            display: "$455M",
            emphasis: true,
          },
          { label: "Optimise", value: 362, display: "$362M" },
          { label: "Defend all", value: 302, display: "$302M" },
          { label: "Onshore now", value: 88, display: "$88M" },
        ],
      },
    ],
  },
  {
    slug: "pb-fintech-commission-caps",
    domain: "market-structure",
    title: "PB Fintech: What Survives the Commission Caps",
    subtitle:
      "Resize acquisition now, win a renewal transition, and grow what IRDAI does not price",
    kind: "Independent strategy case · public data",
    pages: 26,
    sizeMB: "1.6 MB",
    cover: "/research/covers/pb-fintech-commission-caps.png",
    file: "/research/pb-fintech-commission-caps.pdf",
    summary:
      "A 26 page board-style strategy review of what IRDAI's September 2026 draft on insurance distribution commissions does to Policybazaar (PB Fintech), and what to do before the rule is final. The draft caps health commission for distributors at 15% of premium on a first sale and 5% on renewal, against about 24% and an estimated 18% today. On a run rate model of Q2 FY27, it removes about 36% of core insurance revenue (range 30 to 41%) and 62% of renewal revenue, and renewals equal about 95% of core online EBITDA. Doing nothing turns ₹1,036 Cr of run rate core online EBITDA into a ₹543 Cr loss; four controllable moves add ₹527 Cr and only reach break even, while keeping existing renewals on today's terms would add ₹712 Cr in FY28. The recommendation is to resize acquisition by product now, use the draft regulation round to argue for a renewal transition and a disclosed customer fee, and grow credit, UAE and PB Health, which sit outside the caps. Built from the IRDAI paper, company results and NSE prices; product mix and renewal take rates are labelled assumptions with low and high cases, tested with a 10,000 draw Monte Carlo and a market model event study. Not commissioned by PB Fintech and not investment advice.",
    metrics: [
      {
        value: "-36%",
        label: "core insurance revenue removed by the draft (range 30 to 41%)",
      },
      {
        value: "95%",
        label: "of core online EBITDA equalled by renewals, which the draft cuts 62%",
      },
      {
        value: "+₹712 Cr",
        label: "in FY28 if existing renewals keep today's terms, against +₹527 Cr from four cost moves",
      },
    ],
    findings: [
      "The caps take a third of insurance revenue but nearly all core profit. The draft removes about 36% of core insurance revenue and 62% of renewal revenue, and renewal contribution of about ₹980 Cr a year equals 95% of ₹1,036 Cr adjusted core online EBITDA",
      "Per policy, health stops paying for paid acquisition. Five year health contribution falls from ₹11,674 to ₹1,063, motor turns negative and term life keeps three quarters, so health should be bought only below a ₹3,600 acquisition cost and paid motor acquisition stopped",
      "Cost moves are necessary and not enough. Stopping paid motor acquisition, resetting health acquisition cost, automating renewal service and cutting fixed cost 20% add ₹527 Cr and leave run rate core online EBITDA near break even (-₹16 Cr), with a 37% chance of a loss across 10,000 draws",
      "The final wording is worth more than any cut. Keeping existing renewals on today's terms adds ₹712 Cr in FY28 and ₹537 Cr in FY29, agent level caps for distributors add ₹475 Cr, and insurer paid service fees are caught by the draft's 'by whatever name called' definition",
      "The market has already priced one rule win. The share fell 46% after the paper (₹1,886 to ₹1,023), a 53.4% abnormal fall in a market model event study, which implies ₹474 to 578 Cr of EBITDA lost for good, close to the cost moves plus one favourable clause",
    ],
    figures: [
      {
        kind: "bars",
        caption:
          "What Policybazaar earns per ₹100 of a health policy, today and under IRDAI's draft cap for distribution entities. The renewal take rate today is the author's estimate; the company does not disclose it. The renewal cap is the cut that reaches profit, because renewals carry about 95% of core online EBITDA.",
        source: "Summary; the deck's cover and page 6",
        data: [
          { label: "First sale, today", value: 24, display: "₹24" },
          { label: "First sale, draft cap", value: 15, display: "₹15" },
          { label: "Renewal, today (estimate)", value: 18, display: "₹18" },
          {
            label: "Renewal, draft cap",
            value: 5,
            display: "₹5",
            emphasis: true,
          },
        ],
      },
    ],
  },
  {
    slug: "britannia-price-pack-architecture",
    domain: "product",
    title: "Britannia: Keep the Coin, Move the Grams",
    subtitle:
      "Price pack architecture for the next pricing round: hold ₹5 and ₹10, move grams where rivals leave room, take price above ₹20",
    kind: "Independent strategy case · public data",
    pages: 15,
    sizeMB: "0.6 MB",
    cover: "/research/covers/britannia-price-pack-architecture.png",
    file: "/research/britannia-price-pack-architecture.pdf",
    summary:
      "A 15 page pricing committee deck on Britannia's next pricing round after Q2 FY27: which biscuit packs take price, which take grams, where a new price point earns its place, and what it does to margin. Gross margin fell to 39.6% in Q2 FY27, 203 bps below a year ago, after 3.5% of pricing, and as sugar covers roll off at ₹50 spot, cost of goods still rises ₹2.7 per ₹100 of sales, taking gross margin to 37.8% with no new round. The recommended price pack architecture holds every ₹5 and ₹10 MRP, cuts grams only on parity packs below a 105 index on ₹ per 100 g against the named rival, takes 5 to 9% on MRP above ₹20, turns Bourbon ₹20 into a ₹25 pack, and cuts brand funded discount online. Firm moves lift gross margin to 40.1%; two tests and a Parle-G trigger take it to 40.9% against a 40.8% target, worth ₹45 to 59 Cr of gross profit a month after volume loss. Built from company results and the earnings call, broker notes, commodity prices and 48 BigBasket listings; input shares, band weights and elasticities are labelled assumptions, tested with a 10,000 draw Monte Carlo and a sugar sensitivity. Not prepared for or endorsed by Britannia, Parle or ITC, and not investment advice.",
    metrics: [
      {
        value: "+230 bps",
        label: "of gross margin restored by firm moves, 37.8% to 40.1% at ₹50 sugar",
      },
      {
        value: "₹45 to 59 Cr",
        label: "of gross profit a month at stake, with the round against without, after volume loss",
      },
      {
        value: "75%",
        label: "of the round from packs above ₹20, which are 37% of sales",
      },
    ],
    findings: [
      "Keep the coin and move the grams. When Parle and regional brands sold at ₹4.50 and ₹9, Britannia lost transactions even while giving 10 to 13% more grams, so every ₹5 and ₹10 MRP holds, grams come back first as printed 'extra' offers end, and no pack loses more than one biscuit or 3% thickness in a round",
      "The cost is still to come. Covers held Britannia's Q2 sugar near ₹42 a kg against ₹50 spot, so cost of goods rises ₹2.7 per ₹100 of sales and gross margin falls from 39.6% to 37.8% with no new round; sugar is 59% of that rise",
      "Grams move only where a rival leaves room. On ₹ per 100 g against the named rival, Marie Gold ₹10 (index 90) and 50-50 Sweet & Salty (index 100) take grams, while Tiger (105 against Parle-G) and Good Day (116 against 20-20) hold until the rival withdraws its extra grams",
      "Price does the heavy lifting above ₹20. Packs above ₹20 are 37% of sales but carry 75% of the round: 5 to 9% on MRP at held grams, a ₹25 Bourbon pack with 15% more grams, and 3 points less brand funded discount online and in modern trade",
      "Firm moves are a partial recovery by design. From Q2's 39.6%, cost roll off takes -274 bps and the rest of Q2's pricing adds +93; grams (+59), price (+164) and promo (+13), less -3 bps of volume, lift gross margin to 40.1% at ₹50 sugar, 70 bps under target. Two tests (+29) take it to 40.4% and the Parle-G trigger (+48) to 40.9%. Sugar swings the plan by about 190 bps, and 23% of 10,000 draws still land below 39.6%",
    ],
    figures: [
      {
        kind: "diverging",
        unit: " bps",
        caption:
          "Gross margin bridge from Q2 FY27 actual to the full plan, in bps, at ₹50 sugar. Cost roll off and Q2 price carry are what happens with no new round; grams, price and promo are the firm moves; tests and the Parle-G trigger are conditional. Input shares, band weights and elasticities are the author's assumptions with stated ranges.",
        source: "Finding 5; the deck's page 9",
        data: [
          { label: "Cost roll off", value: -274, display: "-274" },
          { label: "Rest of Q2 pricing", value: 93, display: "+93" },
          { label: "Grams", value: 59, display: "+59" },
          { label: "Price", value: 164, display: "+164", emphasis: true },
          { label: "Promo", value: 13, display: "+13" },
          { label: "Volume", value: -3, display: "-3" },
          { label: "Tests", value: 29, display: "+29" },
          { label: "Parle-G trigger", value: 48, display: "+48" },
        ],
      },
    ],
  },
  {
    slug: "cipla-point-of-care-diagnostics",
    domain: "product",
    title: "Cipla: A Point of Care Diagnostics Business",
    subtitle:
      "Turning prescriber reach into test and treat, on ₹954 Cr of capital, 10% of net cash",
    kind: "Cipla Ascend Season 2 · Round 1 submission",
    pages: 5,
    sizeMB: "0.5 MB",
    cover: "/research/covers/cipla-point-of-care-diagnostics.png",
    file: "/research/cipla-point-of-care-diagnostics.pdf",
    summary:
      "A Round 1 case submission for Cipla Ascend Season 2, recommending that Cipla build a point of care diagnostics business on its prescriber reach. The base case reaches ₹615 Cr of FY32 revenue (range ₹307 to 1,048 Cr) at a 19% EBITDA margin, with breakeven in FY30, on ₹954 Cr of capital over five years. Judgement scores and model inputs are labelled assumptions, and the plan starts with a 50 clinic pilot to replace them with measured values.",
    metrics: [
      {
        value: "₹615 Cr",
        label: "FY32 revenue, base case, on labelled assumptions",
      },
      { value: "19%", label: "FY32 EBITDA margin, breakeven in FY30" },
      { value: "26 of 30", label: "point of care kits in a five segment screen" },
    ],
    findings: [
      "Point of care is where a pharma channel wins. On six criteria it scores 26 of 30, against 20 for lung clinics, 17 for path labs, 13 for multispecialty hospitals and 10 for implants and consumables",
      "India is the engine. In Q2 FY27 India grew 12% while group revenue fell 2% and North America fell 19%, and net cash of ₹9,823 Cr covers the five year plan 10.3 times",
      "The base case stays below listed peers. Its 19% margin compares with Molbio at 22.2%, Metropolis at 24.4% and Dr Lal PathLabs at 28.3%, with cartridges reaching 63% of revenue and ₹187 Cr a year of pharma revenue pulled through by FY32",
      "Idle analysers are the risk to manage first. Molbio's utilisation is 42.3%, so analysers are placed only where clinics commit to 3 tests a day",
      "Capital is released through gates. A 50 clinic pilot reads out by March 2027, 4,000 analysers at 3.5 tests a day are due by FY29, and any acquisition waits until after breakeven",
    ],
    figures: [
      {
        kind: "bars",
        caption:
          "Five healthcare segments scored on growth, margin, capital needs, channel fit, price freedom and pharma pull, out of 30. The scores are judgement readings of the evidence rather than survey data.",
        source: "Finding 1; the deck's first slide after the title",
        data: [
          {
            label: "Point of care kits",
            value: 26,
            display: "26 of 30",
            emphasis: true,
          },
          { label: "Lung clinics", value: 20, display: "20 of 30" },
          { label: "Path labs", value: 17, display: "17 of 30" },
          { label: "Multispecialty hospitals", value: 13, display: "13 of 30" },
          { label: "Implants and consumables", value: 10, display: "10 of 30" },
        ],
      },
    ],
  },
  {
    slug: "vyapar-money-trail",
    domain: "product",
    title: "Vyapar Money Trail: Fees a Merchant Can See",
    subtitle:
      "Show merchants every rupee that is cut, and stop billing them for devices that are down",
    kind: "Independent product proposal · public data",
    pages: 19,
    sizeMB: "1.0 MB",
    cover: "/research/covers/vyapar-money-trail.jpg",
    file: "/research/vyapar-money-trail.pdf",
    summary:
      "A product proposal for HDFC Bank's SmartHub Vyapar merchant app, built from public data only: the bank's schedule of charges, NPCI and RBI data, and 595 low star Play reviews. A dead nil rental PoS bills ₹705.64 a month and the merchant learns of it from the debit; the app shows MDR on each payment, but not device fees, device health or progress to rent reversal. The proposal adds a device card that asks \"Is your PoS down?\" and pauses fees when a repair runs late, and a charge view that explains every line, with meters for the ₹1 lakh UPI line and Soundbox rent reversal. App access, 63% of detailed complaints, is treated as a gate to clear first rather than the bet. The deck carries personas, a journey map, a teardown, seven concept screens, 12 business rules, a 10 event tracking plan, two sized pilots and a business case that breaks even at about 20,500 breached outages a year. Personas and model inputs are assumptions until interviews and bank data replace them. Not commissioned or reviewed by HDFC Bank.",
    metrics: [
      {
        value: "₹705.64",
        label: "a month billed for a dead nil rental PoS, against ₹351.64 for a working one",
      },
      {
        value: "25% to 15%",
        label: "target exits within 90 days of a breached outage, tested on 500 outages",
      },
      {
        value: "~20,500",
        label: "breached outages a year to break even, 1 in 95 of 19.4 lakh HDFC PoS",
      },
    ],
    findings: [
      "Bill nothing for a device that is down, and explain every cut where it lands. The device card asks \"Is your PoS down?\" only while QR still takes payments, pauses the ₹499 + ₹99 fees once a repair runs past SLA, and the charge view shows each line as rate × base with a dispute button",
      "A dead terminal is billed at the top slab. It sells nothing, so it pays ₹705.64 a month against ₹351.64 for a working PoS at ₹25,000 to 1 lakh: ₹2,117 over a three month outage, and ₹531 to leave",
      "Charges become a complaint once rent is billed. From 25 Oct to 30 Nov 2026, charges are 3% of SmartHub's low star complaints, against 30% at Paytm and 26% at PhonePe, which bill device rent, 13% at BharatPe and 5% at Google Pay",
      "App access is the gate, not the bet. Login, crashes and \"invalid app version\" drive 63% of 409 detailed low star reviews, 34 on 6 Nov alone, so the build starts once the crash rate holds under Play's 1.09% line for a quarter",
      "The case turns on two bank numbers. Each breached outage nets +₹195.40 against ₹40 lakh a year of fixed cost, so break even is 20,471 outages; tickets per outage and fees already reversed move that from 8,000 to 88,000",
    ],
    figures: [
      {
        kind: "bars",
        caption:
          "Share of low star Play reviews about charges, 25 Oct to 30 Nov 2026. Paytm and PhonePe, which bill device rent, draw a quarter to a third of their complaints on charges; SmartHub draws 3%, which makes the moment a new charge line appears the one to design for. Tags are keyword based and overlap.",
        source: "Finding 3; the deck's page 5, from Google Play reviews pulled 1 Dec 2026",
        data: [
          { label: "Paytm, bills rent", value: 30, display: "30%" },
          { label: "PhonePe, bills rent", value: 26, display: "26%" },
          { label: "BharatPe", value: 13, display: "13%" },
          { label: "Google Pay", value: 5, display: "5%" },
          {
            label: "SmartHub Vyapar",
            value: 3,
            display: "3%",
            emphasis: true,
          },
        ],
      },
    ],
  },
  {
    slug: "regulating-retail-options-boom",
    domain: "market-structure",
    title: "Regulating the Retail Options Boom",
    subtitle: "Evidence from India's 2024–25 equity index derivatives reforms",
    kind: "SSRN working paper",
    pages: 34,
    sizeMB: "0.5 MB",
    cover: "/research/covers/regulating-retail-options-boom.png",
    file: "/research/regulating-retail-options-boom.pdf",
    summary:
      "A difference-in-differences evaluation of SEBI's 2024–25 index derivatives curbs, using untargeted stock options as a within-market control across a 48-month NSE and BSE panel. Index-options notional turnover fell 37–43% below its counterfactual path, premium turnover fell far less, and the smallest retail traders exited hardest.",
    metrics: [
      { value: "37–43%", label: "index-options notional below counterfactual" },
      { value: "-20%", label: "unique individual traders, year on year" },
      { value: "48", label: "months of NSE and BSE panel data" },
    ],
    figures: [
      {
        kind: "bars",
        unit: "%",
        caption:
          "Decline by segment after the first reform wave. The index-options notional figure is measured against its counterfactual path; the other three are year-on-year changes over the same window, so the bases differ and the chart is a comparison of magnitudes rather than of like with like. The targeted segment moved most, and premium turnover moved far less than notional, which is the compositional shift the paper argues for.",
        source:
          "Findings 1, 2 and 4 below, plus the participation result in finding 3",
        data: [
          {
            label: "Index-options notional turnover",
            value: 40,
            range: [37, 43],
            display: "-37 to -43%",
            emphasis: true,
          },
          { label: "Unique individual traders", value: 20, display: "-20%" },
          { label: "Premium turnover", value: 13, display: "-13%" },
          { label: "Cash market daily turnover", value: 9.6, display: "-9.6%" },
        ],
      },
      {
        kind: "bars",
        caption:
          "Participation decline by trader size. A minimum contract size falls mechanically hardest on the smallest traders, and the cohort-level difference-in-differences estimate is larger than any raw cohort decline, which is what separates the reform's effect from the market-wide contraction running alongside it.",
        source:
          "Finding 3 below: 25 to 36 log-point declines in the smallest cohorts, cohort-level DiD -46.8 log points, p = 0.001",
        data: [
          {
            label: "Cohort-level DiD estimate",
            value: 46.8,
            display: "-46.8 log pts",
            emphasis: true,
          },
          {
            label: "Smallest turnover cohorts",
            value: 30.5,
            range: [25, 36],
            display: "-25 to -36 log pts",
          },
        ],
      },
    ],
    publication: {
      venue: "SSRN Working Paper",
      url: "https://papers.ssrn.com/abstract=7135161",
      authors: ["Anklesh Rawat", "Shreshtha Rawat"],
      date: "July 2026",
      abstract:
        "Between October 2024 and April 2025 the Securities and Exchange Board of India (SEBI) rolled out the most aggressive package of retail derivatives curbs attempted in a major market: a package spanning weekly-expiry rationalization, a threefold increase in minimum contract size, and tighter margining and position monitoring. We assemble a 48-month panel of exchange-level turnover (April 2022 to March 2026, NSE and BSE combined) from SEBI Monthly Bulletin annexure tables and combine it with cohort-level participation data from SEBI's own studies to provide early causal evidence on the reforms. Using stock options (untargeted by the reforms) as a within-market control, a trend-adjusted difference-in-differences design implies that index-options notional turnover fell 37–43% below its counterfactual path in the six months following the first wave, while premium turnover fell far less (−13% year on year), consistent with a compositional shift away from deep out-of-the-money weekly contracts. Participation effects were large and fell hardest on the smallest traders, the mechanical incidence of a minimum contract size: unique traders fell 20% year on year, with declines of 25–36 log points concentrated in the smallest turnover cohorts (difference-in-differences estimate −47 log points, permutation-robust). We find no evidence of substitution into the cash market, which contracted alongside; substitution into products outside our panel cannot be ruled out. Aggregate turnover effects attenuate by FY2026 as activity migrated across exchanges, adapted to larger contracts, and, from January 2026, faced a rule-driven downward recalibration of lot sizes; participation effects persist through the latest available data.",
      keywords: [
        "derivatives regulation",
        "retail investors",
        "index options",
        "options trading",
        "investor protection",
        "SEBI",
        "difference-in-differences",
        "event study",
        "market microstructure",
        "India",
      ],
      jel: ["G14", "G18", "G28", "G12", "G41"],
    },
    findings: [
      "Index-options notional turnover fell 37–43% below its counterfactual path over the six months after the first reform wave; roughly a third of the raw decline reflects the concurrent market-wide contraction rather than the curbs",
      "Premium turnover fell only 13% year on year against 29% for notional, and the premium-to-notional ratio reversed a multi-year slide: the reforms changed the composition of activity more than its economic size",
      "Unique individual traders fell 20% year on year, with 25–36 log-point declines concentrated in the smallest turnover cohorts (cohort-level DiD −46.8 log points, p = 0.001)",
      "No detectable substitution into the cash market: cash average daily turnover fell 9.6% year on year, statistically indistinguishable from other untargeted segments",
      "Aggregate turnover effects proved transitory, recovering within five quarters through exchange migration and the January 2026 lot-size recalibration, while the participation contraction did not reverse",
    ],
  },
  {
    slug: "awareness-without-uptake",
    domain: "policy",
    title: "Awareness Without Uptake",
    subtitle:
      "Administrative burden and delivery architecture across four co-located social protection schemes in rural India",
    kind: "SSRN working paper",
    pages: 19,
    sizeMB: "0.3 MB",
    file: "/research/awareness-without-uptake.pdf",
    summary:
      "Four government schemes, measured in the same 51 households in one round, so poverty, literacy and distance are held constant by construction. Awareness is high and flat. What varies is conversion into actual receipt, and it varies with where enrolment has to be completed rather than with how well the scheme is known.",
    publication: {
      venue: "SSRN Working Paper",
      url: "https://papers.ssrn.com/abstract=7239538",
      authors: ["Anklesh Rawat"],
      date: "August 2026",
      abstract:
        "Background. Under-utilisation of targeted entitlements in rural India is routinely attributed to information deficits, and the information campaign is the default policy response. That attribution is difficult to test, because utilisation is almost always studied one scheme at a time and compared across populations, which confounds the delivery architecture of a scheme with the characteristics of the people receiving it. This study asks what constrains utilisation once awareness is close to universal. Methods. Cross-sectional household survey in Bodh Gaya block, Gaya district, Bihar, January 2025, in a village saturated by a resident community intermediary. Fifty-one households reported awareness and utilisation of four co-located schemes: JEEViKA (livelihoods), PDS (food), ICDS (child nutrition) and AB-PM-JAY (hospital insurance). Measuring all four schemes in the same households in a single round holds demand side characteristics such as poverty, literacy and distance constant by construction, so that remaining variation is attributable to how each scheme is administered. We define entitlement conversion as utilisation divided by awareness, a descriptive diagnostic of the compliance costs a household faces after it knows a benefit exists, and report 95% Wilson score intervals with bootstrap intervals for the ratio. Results. Awareness was high and comparatively flat, from 64.7% (PDS; 95% CI 51.0–76.4) to 100% (JEEViKA; 93.0–100.0). Conversion varied far more. The three schemes obtained at a point inside the village converted at 0.79 to 0.98. AB-PM-JAY, which requires documented enrolment at an office outside the village, converted at 0.42 (0.26–0.58) despite being better known than PDS; receipt of this scheme is episodic and partly reflects need for inpatient care, which we address in the limitations. Among 26 households not receiving benefits, the barriers reported most often were procedural complexity (69.2%) and administrative distance (57.7%); lack of information ranked third (30.8%) and none attributed exclusion to the intermediary. Ninety-four per cent named the resident JEEViKA worker as their information source for all four schemes, including three she does not administer. Conclusions. Where a resident intermediary has achieved near-universal reach, the observed loss occurs after the household knows a scheme and before it obtains the benefit, and is associated with where enrolment must be completed and what documents it requires rather than with how well the scheme is known. The design cannot identify why awareness is high, so this speaks to the current margin rather than to campaign effectiveness. Comparing schemes within households converts a question about populations into a question about architectures, which is the object policy can act on.",
      keywords: [
        "social protection",
        "administrative burden",
        "benefit take-up",
        "compliance costs",
        "delivery architecture",
        "public service delivery",
        "Ayushman Bharat PM-JAY",
        "Public Distribution System",
        "community health workers",
        "rural India",
      ],
    },
    metrics: [
      {
        value: "0.42",
        label: "AB-PM-JAY conversion, against 0.79 to 0.98 in-village",
      },
      {
        value: "69.2%",
        label: "named procedural complexity, against 30.8% naming information",
      },
      { value: "4", label: "schemes measured in the same 51 households" },
    ],
    findings: [
      "Awareness was high and comparatively flat across all four schemes, from 64.7% for PDS to 100% for JEEViKA. Conversion of that awareness into actual receipt varied far more",
      "The three schemes obtainable at a point inside the village converted at 0.79 to 0.98. AB-PM-JAY, which requires documented enrolment at an office outside it, converted at 0.42 despite being better known than PDS",
      "Among the 26 households receiving no benefit, procedural complexity (69.2%) and administrative distance (57.7%) were the barriers named most often; lack of information ranked third at 30.8%, and none attributed exclusion to the intermediary",
      "94% named the same resident JEEViKA worker as their information source for all four schemes, including the three she does not administer",
      "Measuring four schemes in the same households holds poverty, literacy and distance constant by construction, so the remaining variation is attributable to how each scheme is administered rather than to who is receiving it",
    ],
    figures: [
      {
        kind: "bars",
        caption:
          "Entitlement conversion, utilisation divided by awareness, for four co-located schemes measured in the same 51 households. The scheme requiring documented enrolment at an office outside the village converts at roughly half the rate of the three obtainable inside it, despite being better known than one of them.",
        source:
          "Findings 1 and 2 below: in-village schemes convert at 0.79 to 0.98, AB-PM-JAY at 0.42",
        data: [
          {
            label: "Schemes obtained inside the village",
            value: 0.885,
            range: [0.79, 0.98],
            display: "0.79 to 0.98",
          },
          {
            label: "AB-PM-JAY, enrolment outside the village",
            value: 0.42,
            display: "0.42",
            emphasis: true,
          },
        ],
      },
      {
        kind: "bars",
        unit: "%",
        caption:
          "Barriers named by the 26 households receiving no benefit from any of the four schemes. The information deficit that the default policy response targets ranks third. These items were asked of households receiving nothing rather than scheme by scheme, so they describe friction in this setting rather than in any one scheme.",
        source:
          "Finding 3 below: procedural complexity 69.2%, administrative distance 57.7%, lack of information 30.8%",
        data: [
          {
            label: "Procedural complexity",
            value: 69.2,
            display: "69.2%",
            emphasis: true,
          },
          { label: "Administrative distance", value: 57.7, display: "57.7%" },
          { label: "Lack of information", value: 30.8, display: "30.8%" },
        ],
      },
    ],
  },
  {
    slug: "india-strategic-metals-transition",
    domain: "sustainable",
    title: "India's Critical Minerals & Green Steel Transition",
    subtitle:
      "A strategic roadmap for securing the energy-transition value chain",
    kind: "Independent research",
    pages: 14,
    sizeMB: "16 MB",
    cover: "/research/covers/india-strategic-metals-transition.png",
    file: "/research/india-strategic-metals-transition.pdf",
    summary:
      "Maps the mid-market decarbonisation gap in Indian steel (the 200+ producers holding 45% of capacity behind the tier-1 integrated players) against the 300 MT 2030 target, critical-mineral supply chains, green-steel economics, and the financial governance needed to fund the transition.",
    metrics: [
      { value: "300 MT", label: "2030 steel capacity target" },
      { value: "200+", label: "mid-market producers mapped" },
      { value: "45%", label: "of capacity outside the tier-1 players" },
    ],
  },
  {
    slug: "msme-credit",
    domain: "credit",
    title: "Bridging India's MSME Credit Gap",
    subtitle:
      "Account Aggregator rails, the analytical last mile, and a DPI-native RegTech execution layer",
    kind: "PolicyPreneur B-Plan Challenge · Team Dstonks",
    pages: 6,
    sizeMB: "1 MB",
    cover: "/research/covers/msme-credit.png",
    file: "/research/msme-credit.pdf",
    summary:
      "100M+ AA-linked accounts created data liquidity, yet a ₹20–25L Cr MSME credit gap persists. Proposes a white-label Technology Service Provider layer that turns raw Account Aggregator data (GST filings, UPI inflow velocity, seasonal cash flow) into probabilistic credit scores with zero balance-sheet risk.",
    metrics: [
      { value: "₹20–25L Cr", label: "MSME credit gap" },
      { value: "100M+", label: "Account Aggregator linked accounts" },
    ],
  },
  {
    slug: "esg-value-and-resilience",
    domain: "sustainable",
    title: "The ESG Advantage",
    subtitle: "Forging resilience and value at RPG Life Sciences",
    kind: "Independent research",
    pages: 14,
    sizeMB: "15 MB",
    cover: "/research/covers/esg-value-and-resilience.png",
    file: "/research/esg-value-and-resilience.pdf",
    summary:
      "An ESG value case on a listed Indian pharma compounding +707% against peers while macro carbon pressure rises: quantifies a ₹5.65 Cr annual carbon-tax exposure, maps strategic materiality, and frames how to decouple financial performance from environmental impact.",
    metrics: [
      { value: "+707%", label: "share performance against peers" },
      { value: "₹5.65 Cr", label: "annual carbon-tax exposure quantified" },
    ],
  },
  {
    slug: "river-as-a-service",
    domain: "product",
    title: "River-as-a-Service: Intelligence & Enforcement",
    subtitle:
      "From service vendor to strategic river manager, on a software-driven ecosystem",
    kind: "Independent research",
    pages: 17,
    sizeMB: "2 MB",
    cover: "/research/covers/river-as-a-service.png",
    file: "/research/river-as-a-service.pdf",
    summary:
      "A strategy roadmap for shifting river management from a hardware-centric, availability-based vendor model to a software-driven ecosystem. Diagnoses the misaligned incentives of the 'hardware trap', proposes a hybrid-intelligence contract with governance and green financing on a hub-and-spoke structure, and lays out a five-year implementation path targeting a 15% Water Quality Index gain.",
    metrics: [
      { value: "15%", label: "targeted Water Quality Index gain" },
      { value: "5 years", label: "implementation path" },
    ],
  },
  {
    slug: "eurusd-currency-analysis",
    domain: "macro",
    title: "EUR/USD: Reading the Majors",
    subtitle:
      "Currency movements, trading patterns, and signals in the euro/dollar pair",
    kind: "Independent research",
    pages: 106,
    sizeMB: "10 MB",
    cover: "/research/covers/eurusd-currency-analysis.png",
    file: "/research/eurusd-currency-analysis.pdf",
    summary:
      "A concise analysis of EUR/USD currency movements: highlighting the key trading patterns and signal-based insights that shape decision-making in the forex market.",
  },
];

export function getResearchDoc(slug: string) {
  return research.find((d) => d.slug === slug);
}
