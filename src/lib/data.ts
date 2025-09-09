import type { Subject } from './types';

export const initialSubjects: Subject[] = [
  {
    id: 'corp-acc',
    name: 'Corporate Accounting',
    shortName: 'CRAA',
    attended: 19,
    delivered: 31,
    color: '217 91% 60%', // Blue
    syllabus: [
        { unit: 1, title: 'Accounting for Debentures', hours: 0, topics: [
            'Redemption of Debentures',
        ]},
        { unit: 2, title: 'Preparation and Presentation of Financial Statements of Companies as per Schedule III (Division I)', hours: 0, topics: [
            'Introduction to Division I Schedule III encompassing its main principles and applicability – [Theory]',
            'Objective and scope with special reference to guidance note on Division I – Non-Ind AS Schedule III to the Companies Act, 2013 issued by ICAI – [Theory]',
            'Preparation of Statement of Profit and Loss [Part II]',
            'Balance Sheet [Part I]',
            'Notes to Accounts',
            'AS-20 [(a) Calculation of earnings attributable to Equity Share Holders, (b) Calculation of Weighted Average number of outstanding Equity shares concerning a public issue, bonus issue, share split, share consolidation, buyback of shares, issue of shares in amalgamation, underwriting commission settled in shares, rights share, call money received (c) Test for dilution, Identifying potential equity shares, Calculation of Incremental EPS and Diluted Earnings per share (with special reference to ESOP, Right Share, Share Warrants, Convertible Debentures, Bonus Issue)]',
            'AS – 22 [(a) Recognition principles of Deferred tax assets, Concept of timing difference and permanent difference (b) Calculation of Current tax and deferred tax and its disclosure in the Statement of Profit & Loss, (c) deferred tax arising due to timing difference in case of Sec.43B, Sec.36 and Sec.32 of the Income Tax Act, 1961, (d) Carry forward of losses and Unabsorbed depreciation, (e) Tax holiday and disclosure requirement under AS-22, (f) MAT and Guidance Note on accounting for MAT credit, (g) Offsetting of Deferred Tax Assets or Deferred Tax Liabilities due to offset of Current tax and Advance tax]',
        ]},
        { unit: 3, title: 'Valuation of Shares with special reference to valuation of Goodwill', hours: 0, topics: [
            'Calculation of Future Maintainable Profit (under Projected profit and past profit method)',
            'Calculation of Capital Employed',
            'Summary of Valuation of Goodwill under [Average Profit Method, Super Profit Method and Capitalisation Method]',
            'Different methods of Valuation of Shares (Net Asset Method Future Cash Flows Method, Discounted Cash Flow (DCF) Method, Dividend Yield Method, Earnings Multiple Method, Market Price Method, Comparable Company Analysis – [Theory])',
            'Valuation of Shares [on Going Concern Basis – Earning Capitalisation Method and Dividend Yield Method, Intrinsic Value or Net Asset Value per Share]',
            'Fair Value per Share',
            'Concept of Normal Rate of Return',
        ]},
        { unit: 4, title: 'Accounting for Business Restructuring', hours: 0, topics: [
            'Internal Reconstruction including Surrender of Shares',
            'Amalgamation of Companies as per AS-14 including intercompany transactions (Excluding intercompany investment in shares and Crossholding of shares)',
        ]},
        { unit: 5, title: 'Accounting for Business Consolidation', hours: 0, topics: [
            'Consolidated Balance Sheet [as per AS-21 issued by ICAI] including dividends paid by the subsidiary company (Excluding chain holding, multiple subsidiaries and interest in a subsidiary acquired on different dates i.e., step acquisition or piecemeal holding) Elimination of intra-group transactions. Treatment of investment by the Holding company in Preference Shares and Debentures of the Subsidiary',
            'Accounting for Investments in Associates AS- 23',
        ]},
    ]
  },
  {
    id: 'fintech',
    name: 'FinTech',
    shortName: 'FINT',
    attended: 19,
    delivered: 26,
    color: '142 76% 36%', // Green
    syllabus: [
        { unit: 1, title: 'Introduction to FinTech', hours: 0, topics: [
            'FinTech: Concept, Scope, Opportunities and Challenges',
            'Evolution of FinTech: 5 Key Eras',
            '5 D’s of FinTech',
            'FinTech Unicorns',
            'Comparison with TechFin',
            'Global Landscape: Key Players and Ecosystems',
        ]},
        { unit: 2, title: 'ABCD: Core Technologies of FinTech', hours: 0, topics: [
            'A. Artificial Intelligence (AI) in FinTech: Concepts and Application Areas of AI, Machine Learning (ML) and Natural Language Processing (NLP) (Credit Scoring, Fraud Detection, Chatbots and Virtual Assistant); Impact of AI in Financial Services; Use of Generative AI and Prompt Engineering in Finance; Ethical Consideration and Challenges',
            'B. Financial Blockchain and Digital Currencies: Blockchain for Finance; Major Digital Currencies, Cryptocurrency: Bitcoin, Ethereum, Initial Coin Offering (ICO); Smart Contracts; Decentralized Finance (DeFi): Concepts, Benefits, Associated Risks',
            'C. Cloud Computing in FinTech: Cloud-Based Financial Services: Benefits and Challenges, Use of IoT-Cloud platforms in BFSI sector',
            'D. Big Data Analytics in FinTech: Big Data Technologies for handling large datasets in Finance; Application of Big Data Analytics (Predicting Market Trends, Customer Behaviour, Customer Insights and Personalization), Real-time Analytics; FinTech Data Protection and Privacy (GDPR, CCPA)',
        ]},
        { unit: 3, title: 'Overview of FinTech Applications and Innovations', hours: 0, topics: [
            'PayTech (Existing Payment Ecosystem and Trends, Innovation in the Payment Ecosystem, UPI, CBDC, Cross-Border Payments)',
            'LendingTech (PayTech Companies as LSP Business Model, BNPL, P2P, Invoice Discounting, Account Aggregator, OCEN and ULI)',
            'InsurTech (Digital Distribution, Connected Insurance, Claims Automation)',
            'WealthTech (Robo Advising, Discount Broking, Algorithmic Trading)',
            'BankTech (Neobank, BaaS, Open Banking, Video Banking)',
            'RegTech & SupTech',
            'Government-led infrastructure to drive FinTech innovations',
            'Cybersecurity challenges',
        ]},
        { unit: 4, title: 'Future Trends in FinTech', hours: 0, topics: [
            'Emerging FinTech Platforms',
            'Alternative Finance',
            'Embedded Finance',
            'Growing Adoption of FinTech Apps with integration of Gamification',
            'Impact of Robotic Process Automation (RPA), Metaverse and Quantum Computing',
            'Green FinTech for Sustainable Solutions',
        ]},
    ]
  },
  {
    id: 'fifm',
    name: 'Financial Markets & Institutions',
    shortName: 'FIFM',
    attended: 30,
    delivered: 42,
    color: '347 91% 60%', // Pink
    syllabus: [
        { unit: 1, title: 'A brief overview of the Indian Financial System', hours: 0, topics: [
            '1.1 Introduction to Indian Financial System - Financial Regulation, Financial Institutions, Financial Markets, Financial Instruments and Financial Services',
            '1.2 Financial Markets in India',
            '1.2.1 Types of Instruments',
            '1.2.2 Participants in the market',
            '1.2.3 Regulators of the market',
        ]},
        { unit: 2, title: 'Money Market', hours: 0, topics: [
            '2.1 Meaning of Money market',
            '2.2 Types of Instruments – Features',
            '2.3 Money market mutual funds and primary dealers (overview)',
        ]},
        { unit: 3, title: 'Primary Market', hours: 0, topics: [
            '3.1 Organisation of Primary market',
            '3.2 A study of public announcement',
            '3.3 Variants of issue: Initial Public Offering, follow on Public Offering, offer for sale; Private placement, Preferential issue, Qualified Institutional Placement, Qualified institutional buyers',
            '3.4 Issue mechanism: Book-building Process and determination of cut off price',
            '3.5 Green Shoe Option',
            '3.6 Underwriting',
        ]},
        { unit: 4, title: 'Overview of Indian Secondary Share market/ Stock market', hours: 0, topics: [
            '4.1 Brief idea about the stock market',
            '4.2 Concept of Exchange Traded Market',
            '4.3 The process of trading in equities: customers, custodians, depositories, clearing and settlement process',
            '4.4 Understanding stock indices (overview)',
            '4.5 Rematerialisation and Dematerialisation process',
            '4.6 Overview of cryptocurrency',
        ]},
        { unit: 5, title: 'Other Financial Markets', hours: 0, topics: [
            '5.1 Meaning of Derivative Market; Types of instruments (Elementary ideas)',
            '5.2 Meaning of Commodity Market; Types of commodities (Elementary ideas)',
            '5.3 Meaning of Bond Market; Types of Instruments',
        ]},
        { unit: 6, title: 'Financial Services', hours: 0, topics: [
            '6.1 Services rendered by Merchant Bank/Investment Bank',
            '6.2 Functions and responsibilities of Book Runner Lead Manager',
            '6.3 Meaning of Financial intermediation',
            '6.4 Services rendered by Investment bank [Merger and acquisition, Venture financing, non-corporate advisory services]',
            '6.5 Operation of mutual funds',
            '6.5.1 Organization of the mutual fund (Sponsors, Trust, Asset Management Company, Custodians)',
            '6.5.2 Asset Under Management and Net Asset Value',
            '6.6 Credit Rating Agencies – Role in financial markets',
        ]},
        { unit: 7, title: 'Banks and Financial Institutions: Sectoral Overview', hours: 0, topics: [
            '7.1 Introduction to Banking',
            '7.2 Financial Sector Reforms in India: Narasimham Committee Recommendations (I & II)',
            '7.3 Types of Banks and Financial Institutions (FIs)',
            '7.3.1 Commercial Banks - introduction, its role in project finance and working capital finance',
            '7.3.2 Development Financial Institutions – An overview and role in the Indian economy',
            '7.3.3 Microfinance Institutions – Concept, features, key benefits, organization',
            '7.3.4 Regional Rural Banks – Genesis of Regional Rural Banks, structure, and functions',
            '7.3.5 Payment Banks (elementary idea or overview)',
            '7.3.6 Small Finance Banks (elementary idea or overview)',
            '7.4 Banker and customer relationship: General, special, and legal',
            '7.5 Important terms used in Banking and FIs: Bank rate, base rate, call money, CASA, CRR, core banking, cross-selling, Digital currency, EBLR, ECS, IMPS, IFSC, MCLR, NEFT, LOU, Plastic money, PLR, RAFA, RTGS, Repo, SLR, SWIFT',
            '7.6 Internet Banking, Cyber Security, and application of AI in banks: Mobile banking',
            '7.7 Role of Treasury (overview)',
        ]},
        { unit: 8, title: 'Financial Products and Services', hours: 0, topics: [
            '8.1 Asset Products – Types of Loans and Advances',
            '8.1.1 Corporate Loans',
            '8.1.2 Retail Loans',
            '8.2 Liability Products - Types of deposits',
            '8.3 Financial Services offered by banks',
        ]},
        { unit: 9, title: 'Lending and Monitoring Process', hours: 0, topics: [
            '9.1 Principles of sound lending',
            '9.2 KYC Policy',
            '9.3 Securitization of Standard Assets',
            '9.4 Basel III norms',
            '9.5 RBI guidelines (Capital Adequacy ratio and concepts related to Basel III norms)',
        ]},
        { unit: 10, title: 'Credit Appraisal Process', hours: 0, topics: [
            '10.1 Non-Performing Assets (NPA): Definition of NPA, Provisioning of Asset Category, Reporting for NPA',
            '10.2 Credit Appraisal Process',
            '10.3 Credit Recovery and Monitoring',
        ]},
        { unit: 11, title: 'Performance Measurement', hours: 0, topics: [
            '11.1 Balance Sheet and Profit and Loss Account for the banks and FIs',
            '11.2 Asset-Liability Management',
            '11.3 CAMELS Model',
        ]},
        { unit: 12, title: 'Banking Laws and Practice', hours: 0, topics: [
            '12.1 Overview of Banking Regulation Act, 1949 (Emphasis on Section 5, 6, 8, 19, 22)',
            '12.2 Banking Ombudsmen (Overview)',
            '12.3 Prevention of Money Laundering Act, 2002: Offence of Money-Laundering, Obligation of Banking Companies, Financial Institutions, and Intermediaries',
            '12.4 SARFAESI Act, 2002: Asset Reconstruction Company- Establishment, functions',
            '12.5 Insolvency and Bankruptcy Code, 2016: NCLT, Establishment, functions',
        ]},
    ]
  },
  {
    id: 'fmbi',
    name: 'Fundamentals of Financial Management',
    shortName: 'FMBI',
    attended: 21,
    delivered: 33,
    color: '45 93% 47%', // Yellow
    syllabus: [
        { unit: 1, title: 'Introduction to Financial Management and Time Value of Money', hours: 0, topics: [
            'Nature, scope, Functions of Financial Management, and Objective of the firm',
            'Time value of money-concept, reasons, compounding and discounting technique, Valuation of securities- Bonds and Equities (Basic Concepts and elementary illustrations)',
        ]},
        { unit: 2, title: 'Financing Decisions', hours: 0, topics: [
            'Different Sources of Finance, Characteristics of different types of long-term debt and equity finance, Method of raising long-term finance',
            'Cost of Capital and Financing Decision: Sources of long-term financing, Estimation of components of cost of capital, Methods for Calculating the cost of equity capital, Cost of Retained Earnings, Cost of Debt and Cost of Preference Capital, Weighted Average Cost of Capital (WACC) and Marginal Cost of Capital (MCC), Relevance of MCC',
            'EBIT-EPS Analysis: Indifference Point, Financial break-even, trading on Equity, Limitations of EBIT-EPS analysis; Introduction to Leverage Analysis: Operating and financial leverage',
            'Significance of capital structure: Determinants of capital structure, Capital structure planning, and designing, Designing of optimum capital structure, Theories of Capital Structure, and value of the firm - relevancy, and Irrelevance of capital structure - Traditional Approach, Net Income, Net Operating Income, Modigliani and Miller (MM) Hypothesis, Under/Over Capitalisation',
        ]},
        { unit: 3, title: 'Dividend Decisions', hours: 0, topics: [
            'Nature of Dividend Decision, Forms of dividend, and Determinants of dividend policy',
            'Relevance and Irrelevance of Dividend Policies - Traditional Approach, Walter’s model, Gordon’s model, Modigliani, and Miller (MM) Hypothesis',
            'Dividend policies in practice',
        ]},
        { unit: 4, title: 'Long Term Investment Decisions', hours: 0, topics: [
            'Introduction',
            'Techniques of Investment appraisal (with relative merits and demerits) and decision rules under different decision situations and Estimation of Net Cash Flow (NCF)',
            'i. Technique based on Accounting Profit: Accounting Rate of Return (ARR)',
            'ii. Techniques based on NCF: Non-Discounting technique - Payback Period; Discounting techniques - Discounted payback period, Net Present Value (NPV), Equivalent Annual Costs',
            'iii. Internal Rate of return (IRR) - Limitations of the IRR method, Multiple IRRs',
            'iv. Modified internal Rate of Return (MIRR) - Definition and explanation of MIRR, Calculating MIRR, Strengths of the MIRR approach',
            'v. Profitability Index',
            'vi. Net Terminal Value',
            'Capital rationing',
        ]},
        { unit: 5, title: 'Working Capital Decisions', hours: 0, topics: [
            'Working Capital: Meaning, Different concepts, and factors',
            'The management of working capital - Policies, Effect on Liquidity and Profitability',
            'The Working capital financing decisions - Primary and Secondary Sources of Liquidity',
            'The Working Capital Cycle (operating Cycle), Effectiveness of Working Capital based on its operating and cash conversion cycles',
            'Assessment of working capital requirement',
            'Management of Accounts Receivables (Debtors), Factoring, and Forfaiting',
            'Management of Cash, Treasury management',
            'Banking norms of working capital finance',
            'Working capital leverage',
        ]},
    ]
  },
  {
    id: 'poma',
    name: 'Principles of Marketing',
    shortName: 'POMA',
    attended: 28,
    delivered: 38,
    color: '24 94% 50%', // Orange
    syllabus: [
        { unit: 1, title: 'Introduction', hours: 0, topics: [
            'Concept, Nature, Scope and Importance of Marketing',
            'Evolution of Marketing (Production, Product, Selling, Marketing, Holistic Marketing)',
            'Selling vs Marketing',
            'Scope of Marketing, Goods v. Services, Unique characteristics of services (overview)',
            'Marketing Mix (4 Ps), Extended Marketing Mix for Services (7Ps)',
            'Marketing Environment: Concept and Importance, Dimensions of Marketing Environment (Micro-Environment and Macro-Environment)',
            'Market Segmentation: Concept, Importance, Criteria for Evaluating Segmentation Efficacy and Bases of Segmentation (Geographic, Demographic, Benefit/USP, Buyer Behaviour, Psychographic/Lifestyle, Hybrid Bases)',
            'Targeting: Concept of Targeting, Patterns of Target Market Selection (Single-Segment, Selective Specialization, Product Specialization, Market Specialization, and Full-Market Coverage)',
            'Positioning: Concept, Importance, and Bases, Product Differentiation vs Market Segmentation',
        ]},
        { unit: 2, title: 'Product', hours: 0, topics: [
            'Product: Concept and Importance',
            'Product Classifications: Business Products (Raw Materials, Processed Materials, OEMs etc.) and Consumer Products (Convenience, Shopping, Specialty, Unsought)',
            'Product Mix and Product Line, Product Mix Dimension: Length, Width, Depth and Consistency',
            'Branding: Concept and Strategies (Individual branding, Corporate Branding, Family Branding, Endorsement Branding, dual Branding)',
            'Packaging: Concept, Levels (Primary, Secondary, Transport), Role, and Functions',
            'Labelling: Concept, Role, and Functions',
            'Product Lifecycle: Concept, Strategies followed at each stage; Alternative Shapes of the PLC Curve: Growth-Decline-Plateau, Cycle-Recycle Pattern, Innovative Maturity (Scalloped Pattern), Fashion, Fad and Style',
            'New Product Development (NPD): Concept, Process, Risks',
            'Consumer Adoption Process: Concept, Process and Risks',
        ]},
        { unit: 3, title: 'Price', hours: 0, topics: [
            'Concept, Significance, Factors affecting price',
            'Pricing Strategies: New Product Pricing (Economy, Penetration, Skimming, Premium); Psychological Pricing; Promotional Pricing (Loss-Leader Pricing, Superficial Discounting, Special Event Pricing)',
            'Pricing Methods: Cost-Based Pricing (Mark-up, Target-return); competition-based Pricing; Demand-Based Pricing; Perceived-Value Pricing; Captive Product Pricing; Differential Pricing; Tender (Sealed Bid) Pricing',
        ]},
        { unit: 4, title: 'Promotion', hours: 0, topics: [
            'Concept, Nature and Importance',
            'Promotional Mix: Concept; Elements (Advertising, Sales Promotion, Personal Selling, Public Relations and Publicity, Direct Marketing)',
            'Factors affecting Promotional Mix',
        ]},
        { unit: 5, title: 'Distribution', hours: 0, topics: [
            'Channels of Distribution: Concept and Importance',
            'Types of Distribution Channels: Consumer Product Channels (Zero-level, One-Level, Two-Level, Three-Level); Industrial Product Channels',
            'Intermediaries in the Channel: Types of Middlemen, Functions of Middlemen',
            'Factors affecting choice of Distribution Channel',
            'Wholesaling: Concept and Functions of Wholesalers',
            'Retailing: Types of retailers (department Store, supermarkets, warehouse retailers, specialty retailers, e-tailers, quick commerce)',
            'Physical Distribution: Concept, Functions (Inventory Control, Order Processing, Warehousing, Materials Handling, and Transportation)',
            'Logistics management (overview), Third Party Logistics (Overview)',
        ]},
    ]
  },
  {
    id: 'hrm',
    name: 'Human Resource Management',
    shortName: 'HRMA',
    attended: 21,
    delivered: 30,
    color: '262 83% 58%', // Violet
    syllabus: [
        { unit: 1, title: 'Introduction to Human Resource Management', hours: 0, topics: [
            '(a) Basic Concepts in Human Resource Management: Concept of Human Resource Management; Functions of Human Resource Management (Overview) Managerial (Planning, Organizing, Staffing, Directing, Controlling) Operative (Procurement, Development, Compensation, Maintenance and Motivation, Integration); Objectives of HRM (Societal; Organizational; Functional; Personal); Evolution of Human Resource Management (Commodity concept; Factor of Production concept; Goodwill concept; Paternalistic Concept; Humanitarian concept; Human Resources concept); Distinction between HRM, Personnel Management (PM) and Human Capital Management (HCM); HR Policies (Concept & Examples of HR Policies); Human Resource Development: Concept & Features; Distinction between HRM and HRD',
            '(b) HR Metrics: Meaning, objectives and benefits; Steps in setting up HR metrics; Levels of Metrics; Types of Metrics; HR Dashboards; HR Scorecard; Common HR Metrics (re: Attendance, Compensation, Benefits, Employee Relations, Health & Safety, Internal Movement)',
        ]},
        { unit: 2, title: 'Planning, Procurement and Internal Mobility of Human Resources', hours: 0, topics: [
            '(a) Human Resource Planning (HRP): Concept of Human Resource Planning (HRP); Quantitative and Qualitative Dimensions of HRP; Steps in the HRP Process',
            '(b) Job Analysis & Design: Concept & Functions of Job Analysis; Steps in the Job Analysis Process; Methods of Collecting Information for Job Analysis; Job Description & Job Specification; Job Design; Job Rotation – Concept, purpose and pitfalls; Job Enlargement and Job Enrichment, Job Enrichment v. Job Enlargement',
            '(c) Recruitment: Concept of Recruitment; Sources of Recruitment (Internal & External), Pros and Cons of various sources of recruitment',
            '(d) Selection: Concept of Selection; Recruitment v. Selection; Selection Process; Types of Selection Tests (Ability tests; Achievement tests; Intelligence tests; Aptitude tests; Personality tests; Emotional Intelligence Tests); Types of Selection Interviews (Based on Contact and Interaction Process)',
            '(e) Placement & Orientation: Concept of Placement Problems associated with Placement; Concept & Importance of Orientation (or Induction)',
            '(f) Transfer: Concept of Transfers; Reasons for Transfers (Production; Plant; Shift; Remedial; Versatility; Tenure; Penal)',
            '(g) Promotion: Concept of Promotion: Types of Promotion (Horizontal; Vertical; Dry); Promotion Decisions: Seniority v. Competence Considerations in promotion decisions, Relative advantages and disadvantages of seniority criterion v. competence criterion, Combining seniority and competence criteria for promotions',
        ]},
        { unit: 3, title: 'Development of Human Resources', hours: 0, topics: [
            '(a) Training & Development: Concept of Training; Concept of Management/Executive Development; Training v. Development; Identifying Training Needs (Organization, Task & People Analysis); Methods of Training (On-the-job & Off-the-job Methods, pros and cons, applicability)',
            '(b) Career Development: Concept of Career Development (including career, career planning, career management); Stages in Career Development (with diagram)',
            '(c) Talent Management: Concept; Need; Initiatives; Process',
        ]},
        { unit: 4, title: 'Compensation of Human Resources', hours: 0, topics: [
            '(a) Performance Appraisal: Concept and Nature of Performance Appraisal; Objectives and Importance of Performance Appraisal; Techniques of Performance Appraisal (Traditional & Modern Methods)',
            '(b) Job Evaluation: Concept of Job Evaluation; Job Evaluation v. Performance Appraisal; Methods of Job Evaluation (Analytical vs Non-Analytical Methods)',
            '(c) Compensation & Wages Administration: Concept of Compensation; Principles of Compensation – Internal Equity, External equity and Worth; Determinants of Compensation; Compensation Management – Concept and Objectives; Intrinsic v. Extrinsic Rewards; Components of Total Compensation – Wages/Salary, Allowances, Fringe Benefits, Perquisites, Non-financial Benefits; Methods of Wage Payments (Time wage system; Guaranteed time rates; piece rate system); Incentives & Benefits, Concept of Incentives; Types of Incentives (Financial & Non-Financial incentives)',
            '(d) Executive Compensation: Concept of Executive Compensation; Special considerations regarding the compensation of top executives; Factors Affecting Executive Compensation; Objectives of executive Compensation; Components of Executive Compensation Packages – Basic salary, Annual Bonus Plan, Managerial Commission, Stock Options, Long-term Incentives, Executive Perks, Pension Schemes, Severance Pay',
        ]},
        { unit: 5, title: 'Maintenance and Integration of Human Resources', hours: 0, topics: [
            '(a) Employee Health & Safety: Definition of Industrial (Employee) Health; Organizational Significance of Employee Health; Occupational Hazards – Concept and Types of Hazards (Chemical, Biological, Environmental and Psychological), Preventive and Curative Measures for Mitigating Occupational Hazards; Industrial Accidents – Definition, Types and Causes, Preventive Measures',
            '(b) Social Security: Concept and Scope of Social Security; Objectives of Social Security Schemes; Components of Social Security',
            '(c) Employee Grievance Handling and Redressal: Definition of ‘grievance’; Nature and Characteristics of Employee Grievances; Sources and Causes of Employee Grievances; Techniques of Grievance Identification; Steps in the Grievance Redressal Procedure',
            '(d) Industrial Disputes: Definition of Industrial Disputes; Causes of Industrial Disputes; Settlement Mechanisms for Industrial Disputes',
        ]},
    ]
  },
];


export const weeklySchedule = [
    { time: '6:00-6:40', mon: 'FIFM (SMD)', tue: 'FINT (TB)', wed: 'CRAA (MOB)', thu: 'FMBI (JYB)', fri: 'FIFM (SMD)' },
    { time: '6:40-7:20', mon: 'FIFM (SMD)', tue: 'POMA (AC)', wed: 'POMA (AC)', thu: 'FIFM (AR)', fri: 'POMA (AC)' },
    { time: '7:20-8:00', mon: 'CRAA (MOB)', tue: 'FIFM (AR)', wed: 'POMA (AC)', thu: 'FINT (TB)', fri: 'POMA (AC)' },
    { time: '8:30-9:10', mon: 'CRAA (MOB)', tue: 'FMBI (JYB)', wed: 'CRAA (MOB)', thu: 'HRMA (TS)', fri: 'HRMA (AB)' },
    { time: '9:10-9:50', mon: 'FINT (TB)', tue: 'FMBI (JYB)', wed: 'FMBI (JYB)', thu: 'HRMA (TS)', fri: 'HRMA (AB)' },
];
