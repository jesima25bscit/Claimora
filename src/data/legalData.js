export const APP_INFO = {
  name: 'Claimora',
  tagline: 'Legal Awareness & Complaint Readiness App',
  disclaimer:
    'Claimora provides plain-language educational legal awareness, complaint preparation forms, and sample templates. It does not constitute formal legal representation.',
};

export const CONSUMER_RIGHTS = [
  {
    id: 'right-safety',
    title: 'Right to Safety',
    badge: 'Core Right',
    summary:
      'Protection against goods and services that are hazardous to life, health, or property.',
    details:
      'Manufacturers and service providers must meet mandatory safety standards, disclose usage risks, and recall unsafe products. You have the right to expect appliances, food, medicines, vehicles, and digital services to be safe for intended use.',
    example:
      'If a pressure cooker or smartphone battery overheats or malfunctions dangerously during normal use, you can demand a recall, replacement, or compensation for injury/damage.',
    actionTip:
      'Look for certified safety marks (e.g., ISI, FSSAI, CE, UL) and stop using any product that sparks, leaks, or causes harm-document the defect immediately.',
  },
  {
    id: 'right-information',
    title: 'Right to Be Informed',
    badge: 'Transparency',
    summary:
      'Clear, truthful details about quality, quantity, potency, purity, standard, and total price before you buy.',
    details:
      'Sellers must not hide mandatory fees, expiry dates, ingredients, warranty limits, or cancellation rules. Honest pre-purchase disclosure helps you compare options without deception.',
    example:
      'An e-commerce checkout cannot silently add a platform protection fee or omit the total price inclusive of taxes until the final payment click.',
    actionTip:
      'Screenshot the product listing, advertised price, and terms & conditions at the time of purchase before they can be altered.',
  },
  {
    id: 'right-choose',
    title: 'Right to Choose',
    badge: 'Fair Market',
    summary:
      'Freedom to select from a variety of goods and services at fair, competitive prices without coercion.',
    details:
      'Businesses cannot force you to buy bundled add-ons, specific insurance, or extra accessories as a mandatory condition for buying a primary product or service.',
    example:
      'A vehicle dealer cannot legally force you to purchase an overpriced dealership accessory kit or in-house insurance to release a car you booked.',
    actionTip:
      'Ask for an itemized quote and politely decline optional add-ons in writing if a seller claims they are compulsory.',
  },
  {
    id: 'right-heard',
    title: 'Right to Be Heard',
    badge: 'Voice',
    summary:
      'Assurance that your genuine grievances will receive fair attention from businesses and consumer forums.',
    details:
      'Companies are expected to maintain accessible grievance redressal channels, acknowledge complaints promptly, and respond with reasons rather than ignoring or silencing buyers.',
    example:
      'An online marketplace must provide a grievance officer contact and ticket tracking ID when a seller ships a counterfeit item.',
    actionTip:
      'Always submit complaints in writing (email or official support portal) so you receive a timestamped ticket or acknowledgment number.',
  },
  {
    id: 'right-redressal',
    title: 'Right to Seek Redressal',
    badge: 'Remedy',
    summary:
      'Right to fair settlement of genuine claims-including refund, repair, replacement, or compensation.',
    details:
      'When a business commits an unfair trade practice, delivers a defective product, or provides deficient service, you can escalate to consumer helplines, ombudsmen, or consumer commissions.',
    example:
      'If an airline cancels a flight without statutory notice or refuses a promised refund, you can seek both a full refund and documented delay compensation.',
    actionTip:
      'State clearly what remedy you want (e.g., full refund within 14 days) and attach invoices and communication logs.',
  },
  {
    id: 'right-education',
    title: 'Right to Consumer Education',
    badge: 'Awareness',
    summary:
      'Access to knowledge and skills needed to make informed, confident choices in the marketplace.',
    details:
      'Understanding your rights, reading contracts carefully, and recognizing deceptive patterns prevents disputes before they happen and strengthens collective consumer protection.',
    example:
      'Knowing the difference between a manufacturer warranty and a store return window helps you act before a short 7-day return period expires.',
    actionTip:
      'Bookmark key terms and check Claimora\'s Informed Decisions guide before signing high-value contracts or subscriptions.',
  },
];

export const CONSUMER_RESPONSIBILITIES = [
  {
    id: 'resp-proof',
    title: 'Keep Proof of Purchase & Payment',
    badge: 'Documentation',
    summary:
      'Always request and retain itemized bills, GST invoices, digital receipts, and warranty cards.',
    details:
      'Without verifiable proof of transaction, proving who sold the item, when it was purchased, and how much you paid becomes significantly harder during a dispute.',
    example:
      'Paying cash without a bill at an electronics shop can make warranty claims or defect complaints nearly impossible later.',
    actionTip:
      'Keep a dedicated cloud folder or photo album for high-value invoices, serial numbers, and UPI/card transaction IDs.',
  },
  {
    id: 'resp-terms',
    title: 'Read Terms, Labels & Return Policies',
    badge: 'Due Diligence',
    summary:
      'Verify expiry dates, ingredients, return windows, and cancellation fees before finalizing payment.',
    details:
      'Many disputes arise from overlooked auto-renewal clauses, non-refundable ticket terms, or restocking fees that were disclosed in the summary.',
    example:
      'Checking whether a free trial converts into an annual paid subscription prevents unexpected credit card charges.',
    actionTip:
      'Scan return eligibility, warranty exclusions, and total payable amount right before clicking Pay.',
  },
  {
    id: 'resp-honest',
    title: 'File Honest & Accurate Claims',
    badge: 'Integrity',
    summary:
      'State exact facts, real financial losses, and unaltered evidence when submitting a complaint.',
    details:
      'Exaggerating damages or omitting crucial facts (such as accidental physical damage caused after delivery) undermines credibility before mediators and consumer commissions.',
    example:
      'Stick to verifiable dates, order numbers, and actual repair or replacement costs when calculating the relief you seek.',
    actionTip:
      'Write your complaint as a factual timeline: Date -> Event -> Evidence -> Remedy Requested.',
  },
  {
    id: 'resp-timely',
    title: 'Act Promptly Within Time Limits',
    badge: 'Timeliness',
    summary:
      'Report defects immediately and escalate before statutory limitation periods expire.',
    details:
      'Banks have strict chargeback windows (often 30-120 days), e-commerce return portals close in days, and consumer commissions enforce legal filing deadlines (typically 2 years from cause of action).',
    example:
      'Reporting a damaged parcel with an unboxing video on the day of delivery protects you far better than complaining three weeks later.',
    actionTip:
      'Send an initial written complaint within 24-48 hours of discovering an issue.',
  },
  {
    id: 'resp-standards',
    title: 'Choose Certified & Authorized Sellers',
    badge: 'Prevention',
    summary:
      'Verify seller identity, safety certifications, and genuine customer support channels before buying.',
    details:
      'Unverified social media ads or suspiciously steep discounts often lead to counterfeit goods or payment scams where the seller disappears.',
    example:
      'Checking a website\'s physical address, HTTPS lock, and official brand authorization prevents most advance-payment scams.',
    actionTip:
      'Prefer traceable payment methods (credit card, UPI, escrow) rather than direct wire transfers to unknown individuals.',
  },
];

export const COMPLAINT_CATEGORIES = [
  {
    id: 'cat-consumer',
    name: 'Consumer Complaints',
    shortLabel: 'Consumer',
    severity: 'Goods & Services',
    color: 'primary',
    summary:
      'General disputes with shops, service providers, airlines, telecoms, or online marketplaces over unfulfilled promises, poor service, or denied refunds.',
    warningSigns: [
      'Paid service is delayed endlessly, cancelled without refund, or delivered below promised quality.',
      'Store refuses a valid return or forces store credit instead of refunding a failed delivery.',
      'Customer support closes tickets without resolving the root issue.',
    ],
    immediateActions: [
      'Compile your invoice, service agreement, and order confirmation in one place.',
      'Send a written grievance email to the company\'s Grievance Officer with a 7-14 day deadline.',
      'Escalate unresolved tickets to National Consumer Helpline (1915) or e-Jagriti.',
    ],
    evidenceNeeded: [
      'Receipt, booking ID, or tax invoice.',
      'Written correspondence and ticket IDs showing prior notice.',
      'Photos or logs proving service shortfall or non-delivery.',
    ],
    typicalRemedies: [
      'Full or partial refund, re-performance of service, or replacement.',
      'Compensation for documented inconvenience or financial loss.',
    ],
    group: 'consumer',
    inSimpleWords:
      'Use this for everyday disputes with shops, online sellers, or service providers when a product or paid service falls short, a refund is denied, or a promise is broken. Start with a written complaint to the company before escalating.',
    examples: [
      'Online marketplace order cancelled or refunded only as store credit',
      'Airline, bus, or railway ticket refund delay or service deficiency',
      'Broadband, mobile, or telecom billing dispute and service downtime',
      'Food delivery missing items, spoiled order, or wrong billing',
      'Home service, gym, or coaching paid package not honoured',
    ],
    timeLimit:
      'Consumer Commission limitation is 2 years from cause of action (Section 69, Consumer Protection Act, 2019); condonation is possible for sufficient cause. Give seller 7–14 days written notice unless return window is closing.',
    whereToFile: [
      {
        name: 'Company Grievance Officer',
        detail:
          'First written escalation to seller or platform Grievance Officer using official support email or portal; note ticket ID and response deadline.',
      },
      {
        name: 'National Consumer Helpline (NCH)',
        detail:
          'Free pre-litigation grievance support against participating companies. Call 1915 or 1800-11-4000, or WhatsApp 8800001915.',
        helpline: '1915 / 1800-11-4000',
        website: 'https://consumerhelpline.gov.in',
      },
      {
        name: 'e-Jagriti Consumer Commission E-Filing',
        detail:
          'Formal complaint to District (consideration up to ₹50 lakh), State (above ₹50 lakh to ₹2 crore), or National (above ₹2 crore) Commission; signed notarized affidavit required.',
        website: 'https://e-jagriti.gov.in',
      },
    ],
    recommendedRouteId: 'route-consumer',
  },
  {
    id: 'cat-cybercrime',
    name: 'Cybercrime & Digital Abuse',
    shortLabel: 'Cybercrime',
    severity: 'Urgent Action',
    color: 'danger',
    summary:
      'Online crimes including identity theft, phishing links, unauthorized account access, UPI/OTP scams, fake loan apps, and digital harassment.',
    warningSigns: [
      'Unknown logins, password reset alerts, or unauthorized deductions from bank/wallet accounts.',
      'Blackmail, impersonation profiles, or threats sent via messaging apps or email.',
      'Requests to install remote-access apps (AnyDesk/TeamViewer) for KYC verification.',
    ],
    immediateActions: [
      'Change compromised passwords immediately and enable 2-factor authentication.',
      'Call 1930 (Cyber Crime Helpline) or report on cybercrime.gov.in right away for financial fraud.',
      'Do not delete abusive messages, headers, or suspicious URLs-take full screenshots.',
    ],
    evidenceNeeded: [
      'Transaction UTR/reference IDs and bank alert SMS screenshots.',
      'Full URLs, phone numbers, email headers, and chat logs.',
      'Device details and timestamps of unauthorized access.',
    ],
    typicalRemedies: [
      'Emergency bank hold/reversal on stolen funds reported quickly.',
      'Takedown of impersonation/phishing accounts and criminal investigation.',
    ],
    group: 'cybercrime',
    inSimpleWords:
      'For online crimes such as UPI or OTP theft, phishing, hacked accounts, fake KYC calls, loan-app harassment, or online blackmail. Report financial fraud to your bank and helpline 1930 immediately — never wait days.',
    examples: [
      'UPI, debit/credit card, or netbanking OTP phishing loss',
      'Fake KYC, screen-sharing app, or impersonation customer-care scam',
      'Hacked email, WhatsApp, or social media account takeover',
      'Fake loan app harassment, threats, or morphed-photo blackmail',
      'Cyberbullying, obscene messages, or online stalking',
    ],
    timeLimit:
      'Report financial cyber fraud immediately (golden hour improves fund-freeze chances) via 1930 and cybercrime.gov.in. Cognizable offences can be reported via Zero FIR under BNSS s.173; keep original messages and devices safe.',
    whereToFile: [
      {
        name: 'Cyber Crime Helpline & National Portal',
        detail:
          'Immediate reporting of financial cyber fraud and other cyber offences online or by phone.',
        helpline: '1930',
        website: 'https://cybercrime.gov.in',
      },
      {
        name: 'Police Station / Zero FIR (BNSS Section 173)',
        detail:
          'Report orally or electronically for cognizable offences and receive a free signed FIR copy immediately; escalate refusal to Superintendent of Police or Magistrate.',
      },
      {
        name: 'Bank Fraud Desk & Emergency 112',
        detail:
          'Freeze cards, block UPI, and raise a written bank fraud ticket immediately. For physical threat or a crime in progress, dial emergency 112.',
        helpline: '112 (Emergency)',
      },
    ],
    recommendedRouteId: 'route-cyber-fraud',
  },
  {
    id: 'cat-public',
    name: 'Public Services & Civic Grievances',
    shortLabel: 'Public Services',
    severity: 'Civic Redressal',
    color: 'accent',
    summary:
      'Delays or failures in municipal utilities, civic certificates, public transport, electricity/water billing, or government portal grievance responses.',
    warningSigns: [
      'Statutory service application exceeds published Citizen Charter processing timelines.',
      'Unresolved utility billing errors, prolonged outages, or ignored civic repair tickets.',
      'Lack of response from a local department despite multiple written follow-ups.',
    ],
    immediateActions: [
      'Note your official application/acknowledgment number and Citizen Charter timeline.',
      'File a follow-up grievance on the official public grievance portal (e.g., CPGRAMS / state portal).',
      'Use Right to Information (RTI) if official status or reasons for delay are withheld.',
    ],
    evidenceNeeded: [
      'Application receipt, docket number, and submission date.',
      'Utility bills, meter readings, or photos of civic/infrastructure issues.',
      'Copies of earlier escalation letters or portal tickets.',
    ],
    typicalRemedies: [
      'Expedited processing of pending public service or correction of erroneous bills.',
      'Official written status explanation and accountability review.',
    ],
    group: 'public',
    inSimpleWords:
      'Use this when a government department, municipality, or public utility delays certificates, ignores civic complaints, overbills utilities, or fails to deliver a public service within its Citizen Charter timeline.',
    examples: [
      'Garbage pile-up, broken streetlights, or municipal road repair ignored',
      'Electricity or water bill overcharging and unresolved meter complaint',
      'Delay in income/caste certificate, ration card, or municipal license',
      'Central or state government application status withheld without reason',
      'Public transport, civic helpline, or government portal grievance unanswered',
    ],
    timeLimit:
      'Citizen Charter timelines apply to service requests. RTI Act Section 7 sets a 30-day reply window (48 hours where life or liberty is involved). CPGRAMS permits an appeal after closure if unsatisfied with the resolution.',
    whereToFile: [
      {
        name: 'Concerned Department / Municipal Office',
        detail:
          'Submit a written complaint at ward office, municipal commissioner, or service centre and get a dated acknowledgement with docket number.',
      },
      {
        name: 'CPGRAMS (Centralized Public Grievance Portal)',
        detail:
          'For Central Ministries/Departments and State government service-delivery grievances; issues a unique registration ID for tracking and appeal after closure.',
        website: 'https://pgportal.gov.in',
      },
      {
        name: 'RTI Online (Central Government Authorities Only)',
        detail:
          'Seek official records or status under RTI for Central Government public authorities only (fee ₹10, text up to 3,000 characters). Do NOT file State authority RTIs here — they are returned without refund; use State RTI portals or post for State bodies.',
        website: 'https://rtionline.gov.in',
      },
    ],
    recommendedRouteId: 'route-civic-work',
  },
  {
    id: 'cat-workplace',
    name: 'Workplace Issues',
    shortLabel: 'Workplace',
    severity: 'Employment Rights',
    color: 'warning',
    summary:
      'Workplace grievances involving unpaid wages/salaries, wrongful termination, missing relieving letters, unsafe conditions, or workplace harassment.',
    warningSigns: [
      'Repeated salary delays without written notice or unexplained deductions from pay.',
      'Pressure to resign without settlement of earned leave, notice pay, or statutory dues.',
      'Unsafe working environment or ignored internal complaints.',
    ],
    immediateActions: [
      'Save copies of your offer letter, employment contract, payslips, and attendance records.',
      'Send a polite, factual HR/management email requesting written clarification or overdue settlement.',
      'Escalate unresolved wage or safety claims to the Labour Commissioner or Internal Committee (IC).',
    ],
    evidenceNeeded: [
      'Signed appointment letter, salary slips, and bank credit history.',
      'Emails, chat approvals, and relieving/termination correspondence.',
      'Details of HR tickets or Internal Committee filings.',
    ],
    typicalRemedies: [
      'Recovery of unpaid salary, notice pay, or statutory benefits.',
      'Formal inquiry and corrective action against unfair or unsafe practices.',
    ],
    group: 'workplace',
    inSimpleWords:
      'For problems at work such as unpaid salary, withheld final settlement, unfair termination, unsafe conditions, or workplace sexual harassment. Keep payslips and written emails and choose Labour or Internal Committee channels carefully.',
    examples: [
      'Unpaid monthly salary, overtime dues, or full-and-final settlement delay',
      'Forced resignation, wrongful termination, or notice-pay dispute',
      'Sexual harassment at the workplace (PoSH Internal or Local Committee)',
      'Unsafe factory, construction site, or office conditions',
      'Non-deposit of provident fund (PF) or statutory benefit deductions',
    ],
    timeLimit:
      'For sexual harassment of women under PoSH Act 2013 s.9, file with the Internal/Local Committee within 3 months (extendable by up to 3 months) and inquiry completes within 90 days. Raise wage and PF grievances promptly and check scheme-specific limits.',
    whereToFile: [
      {
        name: 'HR / Internal Committee (PoSH Act, 2013)',
        detail:
          'Escalate to employer HR in writing. For sexual harassment complaints by women, approach the Internal Committee or Local Committee (ss.6, 9); the Committee must assist in writing if needed.',
      },
      {
        name: 'Labour Commissioner / Ministry of Labour & Employment',
        detail:
          'For unpaid wages, industrial disputes, or labour law issues, contact the State Labour Commissioner or refer to SAMADHAN and Shram Suvidha portals listed on the official Ministry website.',
        website: 'https://www.labour.gov.in/',
      },
      {
        name: 'CPGRAMS (EPFO / ESIC / Government Service Grievances)',
        detail:
          'Raise service-delivery grievances against Central government bodies (including EPFO/ESIC service issues) on CPGRAMS and track with your registration ID.',
        website: 'https://pgportal.gov.in',
      },
    ],
    recommendedRouteId: 'route-civic-work',
  },
  {
    id: 'cat-defective',
    name: 'Defective Products',
    shortLabel: 'Defective Products',
    severity: 'Warranty & Quality',
    color: 'warning',
    summary:
      'Goods that fail to work safely or as promised due to manufacturing faults, broken parts, expired contents, or transit damage.',
    warningSigns: [
      'Product stops functioning normally within the warranty or initial usage period.',
      'Missing components, tampered safety seals, or expired manufacturing/use-by dates.',
      'Recurring repair failures where the service center returns the item with the same fault.',
      'Safety hazards such as overheating, electrical shorts, sharp edges, or chemical leaks.',
    ],
    immediateActions: [
      'Stop using the item if there is any safety risk and take clear photos/videos showing the serial number and fault.',
      'Submit a written defect/warranty claim to both the seller and manufacturer support.',
      'Do not hand over the original invoice or product without receiving a signed job sheet or pickup receipt.',
      'If repeated repairs fail, demand a full replacement or refund in writing.',
    ],
    evidenceNeeded: [
      'Purchase invoice/bill showing date, seller name, and product model/serial number.',
      'Warranty card or terms page from the manufacturer.',
      'Photos/videos of the defect, packaging, and service center job sheets.',
    ],
    typicalRemedies: [
      'Free repair, brand-new replacement, or full refund of purchase price.',
      'Compensation for proven consequential loss or injury under product liability principles.',
      'Recall or safety inspection notice for hazardous batch items.',
    ],
    group: 'consumer',
    inSimpleWords:
      'Use this when a product breaks down, arrives damaged, or fails safety standards within warranty or normal use. Stop using unsafe items and raise a written claim with both seller and brand service centre.',
    examples: [
      'Mobile phone or laptop hardware fault within warranty',
      'Home appliance repeatedly failing after authorised service repair',
      'Expired food, medicine, or sealed packaged item with tampered label',
      'Furniture or electronics delivered broken in transit',
      'Electric shock, overheating, or battery fire risk',
    ],
    timeLimit:
      'File warranty claims before warranty expiry. Consumer Commission complaints carry a 2-year limitation from cause of action under Section 69; report transit damage within the seller return window.',
    whereToFile: [
      {
        name: 'Seller & Manufacturer Authorised Service Centre',
        detail:
          'Submit warranty claim in writing with invoice; collect a stamped job sheet whenever handing over the device for inspection.',
      },
      {
        name: 'National Consumer Helpline (NCH)',
        detail: 'Free pre-litigation grievance escalation for unresolved warranty or defect claims.',
        helpline: '1915 / 1800-11-4000',
        website: 'https://consumerhelpline.gov.in',
      },
      {
        name: 'e-Jagriti Consumer Commission E-Filing',
        detail:
          'Formal consumer complaint for replacement, refund, or product liability compensation before the appropriate Commission.',
        website: 'https://e-jagriti.gov.in',
      },
    ],
    recommendedRouteId: 'route-consumer',
  },
  {
    id: 'cat-overcharging',
    name: 'Overcharging & Hidden Fees',
    shortLabel: 'Overcharging',
    severity: 'Pricing Violation',
    color: 'accent',
    summary:
      'Charging above the Maximum Retail Price (MRP), double-billing, unauthorized service charges, or surprise drip fees added at checkout.',
    warningSigns: [
      'Final bill exceeds the printed MRP on packaged goods or the displayed menu/tariff rate.',
      'Pre-checked donation, insurance, or convenience fee boxes added silently during checkout.',
      'Duplicate debits on your card/UPI statement for a single order or failed transaction.',
      'Mandatory service charges imposed without clear prior consent where rules make them optional.',
    ],
    immediateActions: [
      'Ask for a detailed, itemized printed or digital bill before leaving or completing payment.',
      'Photograph the printed MRP label next to the billed amount as direct proof.',
      'Write to the store manager or platform billing team requesting reversal of the excess charge.',
      'Escalate unresolved overcharging to consumer helplines or weights & measures / legal metrology authorities.',
    ],
    evidenceNeeded: [
      'Itemized bill/invoice clearly showing the charged amount and extra fees.',
      'Photo of the packaged item\'s printed MRP, shelf price tag, or quoted checkout screen.',
      'Bank statement showing duplicate or excess deduction.',
    ],
    typicalRemedies: [
      'Refund of the excess amount charged plus applicable interest.',
      'Reversal of duplicate payment within statutory settlement timelines.',
      'Penalty or corrective action against deceptive pricing practices.',
    ],
    group: 'consumer',
    inSimpleWords:
      'Use this when a bill is above the printed MRP, you are charged twice, or surprise fees or service charges appear without consent. Ask for an itemized bill and photo proof of MRP immediately.',
    examples: [
      'Packaged water or food item billed above printed MRP',
      'Restaurant bill including compulsory service charge without consent',
      'Duplicate UPI or card debit for one purchase',
      'Hidden convenience, packing, or handling fee added at online checkout',
    ],
    timeLimit:
      'Contest within 7–14 days of billing and keep payment proof. Consumer Commission complaints carry a 2-year limitation under Section 69; MRP overcharging can also be reported promptly to State Legal Metrology / weights and measures authorities.',
    whereToFile: [
      {
        name: 'Store / Platform Billing Grievance Desk',
        detail:
          'Share itemized bill and MRP or checkout screenshot; request written reversal of the excess amount to the original payment method.',
      },
      {
        name: 'National Consumer Helpline (NCH)',
        detail: 'Report overcharging or billing disputes and escalate toward formal consumer remedy.',
        helpline: '1915 / 1800-11-4000',
        website: 'https://consumerhelpline.gov.in',
      },
      {
        name: 'e-Jagriti Consumer Commission E-Filing',
        detail: 'Formal consumer complaint for refund of excess charge and corrective orders.',
        website: 'https://e-jagriti.gov.in',
      },
    ],
    recommendedRouteId: 'route-consumer',
  },
  {
    id: 'cat-misleading',
    name: 'Misleading Advertisements',
    shortLabel: 'Misleading Ads',
    severity: 'Deceptive Claim',
    color: 'primary',
    summary:
      'Promotions that make false performance claims, bait-and-switch offers, fake countdown timers, or hide critical conditions in unreadable fine print.',
    warningSigns: [
      'Guaranteed cure, 100% risk-free, or scientifically proven claims without credible evidence.',
      'Up to 80% off or Free banners where mandatory hidden costs nullify the advertised deal.',
      'Fake scarcity timers (Only 1 left - expires in 2 minutes) that reset every time you reload.',
      'Paid influencer endorsements disguised as unbiased organic reviews.',
    ],
    immediateActions: [
      'Capture full-page screenshots or screen recordings of the advertisement, offer banner, and landing page.',
      'Compare what was advertised against the actual delivered product, contract, or invoice.',
      'Demand cancellation and full refund citing misrepresentation of material product features.',
      'Report deceptive ads to advertising standards regulators and official consumer protection portals.',
    ],
    evidenceNeeded: [
      'Screenshots/video of the ad (including date, platform, URL, and influencer handle if applicable).',
      'Copy of the product specs or fine print showing the contradiction.',
      'Purchase proof showing you relied on the advertisement when buying.',
    ],
    typicalRemedies: [
      'Full refund and contract cancellation due to misrepresentation.',
      'Directive ordering the advertiser to withdraw or modify the misleading campaign.',
      'Regulatory penalties for false endorsements and unfair trade practices.',
    ],
    group: 'consumer',
    inSimpleWords:
      'Use this when an advertisement, influencer post, or sales promise makes false claims, hides conditions in fine print, or baits you with a deal that does not exist at checkout.',
    examples: [
      'False cure, miracle fitness, or guaranteed-return product claim',
      'Bait-and-switch sale price unavailable at checkout',
      'Fake discount banner with hidden compulsory charges',
      'Influencer promotion without disclosure or false endorsement',
      'Coaching or service brochure promise contradicted by final contract',
    ],
    timeLimit:
      'Capture ad screenshots before campaigns are taken down (same day). Consumer Commission complaints carry a 2-year limitation under Section 69; misleading ads can also be reported to consumer portals for CCPA/regulatory scrutiny.',
    whereToFile: [
      {
        name: 'Brand / Advertiser Grievance Channel',
        detail:
          'Write to the advertiser citing the specific ad claim, date, and proof of reliance; demand cancellation or full refund.',
      },
      {
        name: 'National Consumer Helpline (NCH)',
        detail: 'Report misleading advertisements and unfair trade practices affecting consumers.',
        helpline: '1915 / 1800-11-4000',
        website: 'https://consumerhelpline.gov.in',
      },
      {
        name: 'e-Jagriti Consumer Commission E-Filing',
        detail: 'Seek relief for misleading representation or unfair trade practice before a Consumer Commission.',
        website: 'https://e-jagriti.gov.in',
      },
    ],
    recommendedRouteId: 'route-consumer',
  },
  {
    id: 'cat-fraud',
    name: 'Fraud & Scams',
    shortLabel: 'Fraud',
    severity: 'Urgent Action',
    color: 'danger',
    summary:
      'Deceptive schemes designed to steal money, personal data, or goods-including fake stores, phishing links, impersonation, and non-delivery scams.',
    warningSigns: [
      'Requests for OTPs, PINs, screen-sharing apps, or upfront processing fees to claim a prize or refund.',
      'Deep discounts (70-90% off) on newly created websites with no verifiable address or phone number.',
      'Pressure tactics demanding immediate payment via irreversible bank transfer or gift cards.',
      'Fake customer care numbers found via unverified search ads instead of official brand websites.',
    ],
    immediateActions: [
      'Freeze or block compromised cards/accounts immediately through your bank\'s official app or helpline.',
      'Report financial cyber fraud right away to your national cybercrime helpline (e.g., 1930 in India) to attempt freezing funds.',
      'Preserve URLs, payment UTR/transaction IDs, phone numbers, and chat screenshots before blocking the scammer.',
      'File a formal bank dispute / chargeback request in writing with your transaction reference.',
    ],
    evidenceNeeded: [
      'Bank/UPI/card statement showing transaction ID, timestamp, and recipient account.',
      'Screenshots of the fraudulent listing, website URL, SMS/WhatsApp messages, or caller ID.',
      'Copy of your bank fraud ticket number and police/cybercrime acknowledgment.',
    ],
    typicalRemedies: [
      'Transaction reversal / chargeback via card network or bank fraud desk.',
      'Account freeze on recipient fraudster wallets when reported within the golden hour.',
      'Criminal cyber complaint + consumer grievance against negligent intermediaries.',
    ],
    group: 'cybercrime',
    inSimpleWords:
      'Use this for deliberate cheating for money or goods — fake shopping websites, prize-lottery scams, advance-fee tricks, or non-delivery by fraudsters. Protect your bank account first and report cyber fraud at once.',
    examples: [
      'Fake online store taking advance payment and never delivering',
      'Fake prize, lottery, or KYC processing-fee scam payment',
      'Impersonation of bank officer or government official for money',
      'Fake job or travel agency collecting non-refundable fees',
      'Social media marketplace seller taking UPI advance and disappearing',
    ],
    timeLimit:
      'Act immediately on payment fraud: block cards and call your bank fraud helpline and 1930 at once. FIR reporting for cheating is not subject to consumer return windows; consumer claims carry a 2-year Section 69 limitation where applicable.',
    whereToFile: [
      {
        name: 'Bank Fraud Helpline & Cyber Crime 1930',
        detail:
          'Call immediately to freeze recipient accounts and report financial cyber fraud; keep UTR IDs and recipient account details ready.',
        helpline: '1930',
        website: 'https://cybercrime.gov.in',
      },
      {
        name: 'Police Station / FIR (BNSS Section 173)',
        detail:
          'File FIR for cheating or fraud at any police station (Zero FIR) and receive a free signed copy immediately.',
      },
      {
        name: 'National Consumer Helpline (NCH)',
        detail:
          'For non-delivery or deceptive trade practice by an identifiable seller, also lodge a consumer grievance where appropriate.',
        helpline: '1915',
        website: 'https://consumerhelpline.gov.in',
      },
    ],
    recommendedRouteId: 'route-cyber-fraud',
  },
];

export const COMPLAINT_STEPS = [
  {
    id: 'step-1',
    number: 1,
    title: 'Pause & Preserve All Evidence',
    duration: 'Day 0-1',
    summary: 'Secure receipts, screenshots, photos, and payment records before contacting anyone.',
    actions: [
      'Save the invoice, order confirmation email, and payment transaction ID.',
      'Take clear photos or video of defective goods, packaging, or price tags.',
      'Screenshot product listings, ads, chat messages, and return policy pages before they change.',
    ],
    tip: 'Never rely solely on verbal phone promises-always follow up with an email summarizing what was discussed.',
  },
  {
    id: 'step-2',
    number: 2,
    title: 'Identify Your Issue & Desired Remedy',
    duration: 'Day 1',
    summary: 'Classify the dispute and decide clearly what outcome you are requesting.',
    actions: [
      'Categorize the problem: Fraud, Defective Product, Overcharging, or Misleading Ad.',
      'Calculate the exact monetary loss (item cost, extra fee, shipping, repair bill).',
      'Choose a specific remedy: full refund, free replacement, repair, or fee reversal.',
    ],
    tip: 'Specific requests (Refund of ₹4,200 within 7 business days) get faster resolutions than vague complaints.',
  },
  {
    id: 'step-3',
    number: 3,
    title: 'Send a Written Notice to the Business',
    duration: 'Day 1-3',
    summary: 'Give the seller or service provider a clear, formal chance to fix the problem.',
    actions: [
      'Contact official customer support or the designated Grievance Officer in writing.',
      'Include your order/account number, brief timeline, attached evidence, and clear deadline (e.g., 7-14 days).',
      'Save the support ticket ID, email sent receipt, or registered post acknowledgment.',
    ],
    tip: 'Keep your tone calm, polite, and factual-written notices often become exhibits if you escalate later.',
  },
  {
    id: 'step-4',
    number: 4,
    title: 'Escalate to Official Helplines or Ombudsman',
    duration: 'After 7-15 Days (or Immediately for Fraud)',
    summary: 'If ignored or unfairly rejected, lodge a complaint with a national helpline or sector regulator.',
    actions: [
      'File on the National Consumer Helpline portal or call the toll-free consumer helpline.',
      'For banking, UPI, insurance, or telecom disputes, escalate to the sector Ombudsman if unresolved.',
      'For unauthorized digital fraud, alert your bank and cybercrime helpline immediately without waiting.',
    ],
    tip: 'Attach your earlier seller ticket ID-regulators check whether you first gave the company notice.',
  },
  {
    id: 'step-5',
    number: 5,
    title: 'Prepare & File a Formal Consumer Claim',
    duration: 'If Unresolved',
    summary: 'Submit a structured formal complaint to the appropriate Consumer Commission or e-filing portal.',
    actions: [
      'Organize all documents chronologically into a clean Complaint Index.',
      'Verify pecuniary and territorial jurisdiction (based on where you live/work or where the seller operates).',
      'File online (e.g., e-Jagriti / e-Daakhil) or in person with the required nominal fee.',
    ],
    tip: 'Many disputes settle during pre-litigation mediation once a formal notice is issued.',
  },
  {
    id: 'step-6',
    number: 6,
    title: 'Track Updates & Document All Follow-Ups',
    duration: 'Ongoing',
    summary: 'Monitor docket numbers, attend mediation/hearings, and verify compliance with orders.',
    actions: [
      'Keep all docket/case numbers and hearing dates in one log.',
      'Respond promptly to mediator or commission requests for clarification.',
      'Once resolved, confirm the refund or replacement is fully received before closing the ticket.',
    ],
    tip: 'Maintain a simple dated log of every call and email until funds arrive in your account.',
  },
];

export const REQUIRED_INFORMATION = [
  {
    id: 'req-complainant',
    category: '1. Your Contact Details',
    required: true,
    items: [
      'Full legal name',
      'Current residential address (helps establish local jurisdiction)',
      'Active phone number and email address for official updates',
    ],
    whyItMatters: 'Helplines and consumer forums need verified contact details to send notices and track your case.',
  },
  {
    id: 'req-opposite',
    category: '2. Seller / Service Provider Details',
    required: true,
    items: [
      'Registered business name & brand name (check the bottom of the invoice or website Terms)',
      'Physical/registered office address, support email, or marketplace seller ID',
      'GSTIN / registration number (if shown on the invoice)',
    ],
    whyItMatters: 'Notices cannot be served accurately if only a social media handle or nickname is provided.',
  },
  {
    id: 'req-transaction',
    category: '3. Transaction & Timeline Facts',
    required: true,
    items: [
      'Order ID / Invoice number / Booking reference',
      'Date of purchase, delivery date, and exact date the issue was discovered',
      'Exact amount paid and payment method (UPI, Credit Card, NetBanking, Cash)',
    ],
    whyItMatters: 'Exact dates verify warranty eligibility, return windows, and statutory limitation periods.',
  },
  {
    id: 'req-evidence',
    category: '4. Documentary Proof & Exhibits',
    required: true,
    items: [
      'Copy of bill, tax invoice, or digital receipt',
      'Screenshots of product listing, advertised claims, or MRP label',
      'Photos/videos showing the defect, wrong item, or damaged packaging',
      'Copies of prior emails, chat transcripts, or complaint ticket numbers',
    ],
    whyItMatters: 'Clear documentary evidence establishes facts quickly without relying on verbal claims.',
  },
  {
    id: 'req-relief',
    category: '5. Specific Relief Requested',
    required: true,
    items: [
      'Primary remedy sought (e.g., full refund, free replacement, repair, reversal of excess fee)',
      'Any documented out-of-pocket loss (shipping, independent repair, bank charges)',
      'Reasonable deadline requested for resolution',
    ],
    whyItMatters: 'Decision-makers and mediators need a clear, reasonable, itemized demand to issue a settlement.',
  },
];

export const COMPLAINT_DOCUMENT_CHECKLIST = [
  {
    id: 'docgroup-identity',
    category: 'Identity & Jurisdiction Proof',
    shortLabel: 'Identity & Address',
    whyItMatters: 'Official portals and forums verify who is filing and which office or commission has territorial jurisdiction. Filing for a family member? Also attach a signed authorization letter and their ID copy.',
    items: [
      {
        id: 'doc-id-card',
        title: 'Government Photo ID (Aadhaar, Voter ID, PAN, or Passport)',
        essential: true,
        detail: 'Use a clear copy of the front and back where both sides carry details.',
        format: 'Photocopy or PDF/JPG scan; carry original for verification',
      },
      {
        id: 'doc-address-proof',
        title: 'Current Residential Address Proof',
        essential: true,
        detail: 'Recent electricity, water, or gas bill, Aadhaar, or rent agreement matching your present address.',
        format: 'Bill dated within the last 3 months is preferred',
      },
      {
        id: 'doc-passport-photos',
        title: 'Passport-Size Photographs',
        essential: false,
        detail: 'Needed for physical court filings, affidavits, and several offline statutory forms.',
        format: 'Keep 4 to 6 recent passport-size photographs ready',
      },
    ],
  },
  {
    id: 'docgroup-bills',
    category: 'Bills, Orders & Payment Proof',
    shortLabel: 'Bills & Payments',
    whyItMatters: 'Invoices and payment records prove what you bought, how much you paid, and which seller or provider is legally responsible.',
    items: [
      {
        id: 'doc-tax-invoice',
        title: 'Tax Invoice, Bill, or Cash Memo',
        essential: true,
        detail: 'Check that seller legal name, GSTIN (if any), date, and item price are clearly legible.',
        format: 'Original PDF invoice or sharp photo of paper bill',
      },
      {
        id: 'doc-payment-proof',
        title: 'Payment Proof (UPI, Card, or Net Banking)',
        essential: true,
        detail: 'Must show Transaction ID (UTR/RRN), payment date, amount paid, and beneficiary/payee name.',
        format: 'Full-screen UPI/card screenshot or bank statement page',
      },
      {
        id: 'doc-order-confirmation',
        title: 'Order Confirmation or Booking Reference',
        essential: true,
        detail: 'Order confirmation email, SMS, or ticket containing order ID, item description, and booking date.',
        format: 'Save confirmation email as PDF or screenshot full SMS',
      },
    ],
  },
  {
    id: 'docgroup-evidence',
    category: 'Product, Listing & Damage Evidence',
    shortLabel: 'Listing & Damage',
    whyItMatters: 'Visual and listing evidence proves what was advertised or delivered versus what you actually received, including defects, wrong items, and price discrepancies.',
    items: [
      {
        id: 'doc-listing-screenshots',
        title: 'Product Listing, Advertisement, or MRP Screenshots',
        essential: false,
        detail: 'Capture the full screen with website/app URL, seller name, listed price, and promised features or offers.',
        format: 'Timestamped screenshots saved as PDF or PNG',
      },
      {
        id: 'doc-delivery-record',
        title: 'Delivery Challan, Courier AWB, or Tracking Page',
        essential: false,
        detail: 'Establishes delivery date, package weight, and whether damage or non-receipt was reported at delivery.',
        format: 'Courier tracking PDF or delivery note photo',
      },
      {
        id: 'doc-defect-photos',
        title: 'Photos or Videos of Defect, Damage, or Wrong Item',
        essential: false,
        detail: 'Take clear close-ups plus wide shots showing model/serial stickers; keep originals without filters or editing.',
        format: 'Original JPG/PNG photos or short MP4 videos',
      },
    ],
  },
  {
    id: 'docgroup-warranty-repair',
    category: 'Warranty & Service Records',
    shortLabel: 'Warranty & Repair',
    whyItMatters: 'Warranty terms and authorized service-centre reports establish that the fault is covered and that you approached the brand for repair first.',
    items: [
      {
        id: 'doc-warranty-card',
        title: 'Warranty Card or Guarantee Certificate',
        essential: false,
        detail: 'Check warranty start date, covered parts, and exclusions; attach extended warranty or AMC contract if purchased.',
        format: 'Scan warranty booklet pages and warranty card',
      },
      {
        id: 'doc-service-report',
        title: 'Service Centre Job Sheet or Repair Estimate',
        essential: false,
        detail: 'Written inspection diagnosis or estimate from an authorized service centre confirming the manufacturing defect.',
        format: 'Stamped job sheet or signed estimate PDF',
      },
      {
        id: 'doc-repair-refusal',
        title: 'Repair, Warranty, or Replacement Refusal Reply',
        essential: false,
        detail: 'Written response from the brand or seller declining free repair, warranty coverage, or replacement.',
        format: 'Email PDF or signed letter scan',
      },
    ],
  },
  {
    id: 'docgroup-communication',
    category: 'Communication & Legal Notice Trail',
    shortLabel: 'Correspondence',
    whyItMatters: 'Shows you gave the seller, bank, or authority a fair chance to resolve the dispute and documents their replies, delays, or broken promises.',
    items: [
      {
        id: 'doc-support-tickets',
        title: 'Customer Support Ticket Numbers & Written Replies',
        essential: true,
        detail: 'List complaint reference IDs, dates, agent names, promised resolution dates, and refund promises in order.',
        format: 'Ticket emails saved as PDF or a dated reference list',
      },
      {
        id: 'doc-email-chat-records',
        title: 'Email Threads or WhatsApp/SMS Chat Records',
        essential: true,
        detail: 'Include cancellation/refund promises and full conversations with sender details and timestamps visible.',
        format: 'Exported chat PDF/text or sequential full screenshots',
      },
      {
        id: 'doc-legal-notice-proof',
        title: 'Legal Notice Copy & Postal Delivery Receipt',
        essential: false,
        detail: 'Copy of formal notice sent to the opposite party plus speed-post/courier tracking showing delivery or refusal.',
        format: 'Signed notice scan + tracking printout',
      },
    ],
  },
  {
    id: 'docgroup-authority',
    category: 'Helpline, Police & Forum Filings',
    shortLabel: 'Official Filings',
    whyItMatters: 'Acknowledgments and fee receipts from helplines, police, and online portals track escalation between authorities and prove timely filing.',
    items: [
      {
        id: 'doc-consumer-docket',
        title: 'National Consumer Helpline Docket (1915 / Online)',
        essential: false,
        detail: 'Docket number SMS, email, or acknowledgment downloaded from consumerhelpline.gov.in with merchant responses.',
        format: 'Docket SMS screenshot or PDF acknowledgment',
      },
      {
        id: 'doc-fir-cyber-ack',
        title: 'FIR/DDR Copy or Cybercrime Acknowledgment',
        essential: false,
        detail: 'FIR or Daily Diary copy from police; for online fraud also attach your cybercrime.gov.in NCRP PDF and 1930 reference number.',
        format: 'FIR PDF or cybercrime.gov.in NCRP PDF',
      },
      {
        id: 'doc-forum-portal-receipt',
        title: 'Forum, CPGRAMS, or RTI Filing Receipt & Fee Challan',
        essential: false,
        detail: 'e-Jagriti filing receipt with court-fee challan, PG Portal registration ID, or RTI application with fee payment proof.',
        format: 'Official portal PDF receipt and fee payment proof',
      },
    ],
  },
  {
    id: 'docgroup-banking',
    category: 'Banking, Financial & Loss Proof',
    shortLabel: 'Financial Loss',
    whyItMatters: 'Bank entries prove unauthorized or failed debits, loan terms prove repayment disputes, and expense bills prove out-of-pocket financial loss.',
    items: [
      {
        id: 'doc-bank-statement',
        title: 'Bank Statement Showing Disputed or Failed Debit',
        essential: false,
        detail: 'Highlight unauthorized, duplicate, or unreversed debit rows; attach cheque bounce return memo for cheque disputes.',
        format: 'Bank-issued PDF statement (never share PIN/OTP/CVV)',
      },
      {
        id: 'doc-loan-schedule',
        title: 'Loan Sanction Letter or EMI Repayment Schedule',
        essential: false,
        detail: 'Shows sanctioned amount, interest rate, EMI amount, foreclosure quote, or No Objection Certificate terms.',
        format: 'Sanction letter PDF or lender app statement PDF',
      },
      {
        id: 'doc-loss-bills',
        title: 'Out-of-Pocket Loss Expense Bills',
        essential: false,
        detail: 'Original bills for courier return fees, alternate repair, travel, or medical expenses caused by the deficiency.',
        format: 'Original receipts / bills scanned clearly',
      },
    ],
  },
  {
    id: 'docgroup-employment',
    category: 'Workplace & Employment Records',
    shortLabel: 'Workplace',
    whyItMatters: 'Employment contracts and salary records establish your agreed pay, service period, and unpaid dues in labour or salary disputes.',
    items: [
      {
        id: 'doc-appointment-letter',
        title: 'Appointment / Offer Letter or Employment Contract',
        essential: false,
        detail: 'Proves designation, date of joining, agreed CTC/salary breakup, and notice period clauses.',
        format: 'Signed offer/appointment letter PDF',
      },
      {
        id: 'doc-salary-slips',
        title: 'Salary Slips & Bank Salary Credit Entries',
        essential: false,
        detail: 'Attach last 3 to 6 months salary slips alongside matching bank credit rows (and Form 16 if available).',
        format: 'Salary slip PDFs and bank statement pages',
      },
      {
        id: 'doc-relieving-letter',
        title: 'Relieving, Resignation, or Termination Letter',
        essential: false,
        detail: 'Establishes resignation date, notice period served, last working day, and full-and-final settlement status.',
        format: 'Company email PDF or signed letter scan',
      },
    ],
  },
];

export const LEGAL_DEFINITIONS = [
  {
    id: 'def-consumer',
    term: 'Consumer',
    category: 'Core Concepts',
    plainMeaning:
      'Any person who buys goods or hires/avails services for personal or household use (not for commercial resale) for a paid or promised price.',
    example:
      'If you buy a laptop for personal study or work-from-home, you are a consumer. A wholesaler buying 50 laptops to resell is generally not.',
    whyItMatters:
      'Qualifying as a consumer determines whether you can use fast-track Consumer Protection forums.',
  },
  {
    id: 'def-unfair-trade',
    term: 'Unfair Trade Practice',
    category: 'Violations',
    plainMeaning:
      'A deceptive, fraudulent, or dishonest business tactic used to promote sales or mislead buyers.',
    example:
      'Advertising a 50% off clearance after secretly doubling the original price tag the night before.',
    whyItMatters:
      'You can challenge unfair trade practices even if the underlying product physically works, because the sales method itself violated your rights.',
  },
  {
    id: 'def-deficiency',
    term: 'Deficiency in Service',
    category: 'Violations',
    plainMeaning:
      'Any fault, imperfection, shortcoming, or inadequacy in the quality, nature, or manner of performance of a service promised to you.',
    example:
      'A courier company losing an insured parcel, a bank failing to reverse a failed ATM debit, or a broadband provider ignoring prolonged outages.',
    whyItMatters:
      'Service industries (banking, telecom, travel, healthcare, repairs) are accountable for promised quality and timelines.',
  },
  {
    id: 'def-defect',
    term: 'Product Defect',
    category: 'Violations',
    plainMeaning:
      'A fault, imperfection, or shortcoming in the quality, quantity, potency, purity, or standard of a physical product.',
    example:
      'A new washing machine whose motor burns out in the second week or a packaged food item contaminated inside a sealed jar.',
    whyItMatters:
      'Proving a defect entitles you to repair, replacement, refund, or product liability remedies.',
  },
  {
    id: 'def-mrp',
    term: 'Maximum Retail Price (MRP)',
    category: 'Pricing & Billing',
    plainMeaning:
      'The highest price printed on a pre-packaged commodity that a retailer is legally permitted to charge, inclusive of all taxes.',
    example:
      'Charging ₹50 for a bottled drink whose printed MRP is ₹20 (outside clearly exempt regulated exceptions) is illegal overcharging.',
    whyItMatters:
      'Sellers can sell below MRP, never above it-knowing this prevents retail overcharging.',
  },
  {
    id: 'def-warranty-guarantee',
    term: 'Warranty vs. Guarantee',
    category: 'Contracts & Terms',
    plainMeaning:
      'A warranty is typically a written promise to repair or replace faulty parts under conditions; a guarantee is a broader assurance (often promising full refund or replacement if the item fails).',
    example:
      'A refrigerator may carry a 1-year comprehensive warranty and a 10-year compressor-only warranty.',
    whyItMatters:
      'Always read what parts, labor charges, and shipping costs are covered before assuming a claim is free.',
  },
  {
    id: 'def-chargeback',
    term: 'Chargeback',
    category: 'Payments & Fraud',
    plainMeaning:
      'A formal payment reversal initiated through your debit/credit card issuer when a merchant defrauds you, double-charges, or fails to deliver promised goods.',
    example:
      'If a rogue website charges your card and never ships the order or replies to emails, your bank can dispute the charge with the card network.',
    whyItMatters:
      'Chargebacks often recover money much faster than waiting on lengthy court proceedings-but have strict filing deadlines.',
  },
  {
    id: 'def-limitation',
    term: 'Limitation Period',
    category: 'Procedure',
    plainMeaning:
      'The legal deadline within which you must file a formal complaint after a dispute arises.',
    example:
      'Under many consumer protection statutes (such as India\'s Consumer Protection Act, 2019), complaints must generally be filed within 2 years from when the cause of action arose.',
    whyItMatters:
      'Waiting too long can cause a valid claim to be dismissed unless you prove strong, unavoidable reasons for the delay.',
  },
  {
    id: 'def-jurisdiction',
    term: 'Jurisdiction',
    category: 'Procedure',
    plainMeaning:
      'The legal authority of a particular consumer commission or forum to hear your case based on claim value and geographic location.',
    example:
      'Modern consumer laws often allow you to file where *you* reside or work, rather than forcing you to travel to the seller\'s distant headquarters.',
    whyItMatters:
      'Filing in the correct forum prevents administrative rejection and saves travel costs.',
  },
  {
    id: 'def-ombudsman',
    term: 'Ombudsman',
    category: 'Redressal Bodies',
    plainMeaning:
      'An independent, impartial official appointed to investigate and resolve consumer complaints against regulated industries (banking, insurance, electricity, telecom) free of charge.',
    example:
      'If your bank rejects a valid unauthorized-transaction claim or delays resolving it past 30 days, you can escalate to the Banking Ombudsman.',
    whyItMatters:
      'Ombudsmen offer a faster, zero-fee alternative to formal litigation for regulated sectors.',
  },
  {
    id: 'def-caveat',
    term: 'Caveat Emptor vs. Caveat Venditor',
    category: 'Core Concepts',
    plainMeaning:
      'Buyer beware (old rule placing risk on buyers) versus Seller beware (modern consumer protection holding sellers responsible for undisclosed defects and honest claims).',
    example:
      'While buyers should inspect obvious details, sellers cannot hide internal defects and blame the buyer later.',
    whyItMatters:
      'Modern laws favor transparency and seller accountability, especially for online purchases you cannot inspect physically.',
  },
  {
    id: 'def-dark-pattern',
    term: 'Dark Patterns',
    category: 'Digital Rights',
    plainMeaning:
      'Manipulative website or app interface designs that trick users into buying extras, subscribing unintentionally, or struggling to cancel.',
    example:
      'Adding a warranty plan automatically to your cart (basket sneaking) or hiding the Cancel Subscription button inside five menus.',
    whyItMatters:
      'Regulators increasingly classify dark patterns as unfair trade practices eligible for refund and action.',
  },
  {
    id: 'def-misleading-ad',
    term: 'Misleading Advertisement',
    category: 'Violations',
    alsoKnownAs: 'false advertisement, deceptive ad, false claim',
    plainMeaning:
      'An advertisement that gives false information about a product or service, makes a fake guarantee, or tricks buyers about its quality, quantity, or benefits.',
    example:
      'An ad promising "cure your diabetes in 7 days without medicine" for an unverified herbal supplement, or claiming a phone has 5G when it only supports 4G.',
    whyItMatters:
      'You can complain against misleading ads to the advertiser, platform Grievance Officer, National Consumer Helpline (1915), or the Consumer Commission, and the CCPA can penalize misleading claims.',
  },
  {
    id: 'def-drip-pricing',
    term: 'Drip Pricing',
    category: 'Pricing & Billing',
    alsoKnownAs: 'hidden charges, surprise fees, mandatory add-ons',
    plainMeaning:
      'Advertising a low starting price and then revealing compulsory extra charges — like service, handling, or convenience fees — only as you move towards checkout.',
    example:
      'A food-delivery app shows a meal at ₹199, but by the payment page adds a ₹35 "packaging charge", ₹49 "delivery fee", and ₹20 "platform fee" you could not remove.',
    whyItMatters:
      'Drip pricing is recognized as a dark pattern under Indian consumer rules. Always check the final all-inclusive bill before paying and screenshot every checkout step if extra charges appear.',
  },
  {
    id: 'def-unfair-contract',
    term: 'Unfair Contract Term',
    category: 'Contracts & Terms',
    alsoKnownAs: 'one-sided clause, unfair term, unfair condition',
    plainMeaning:
      'A standard contract condition written heavily in the business\'s favour that unfairly reduces your rights or shifts all risk onto you.',
    example:
      'A repair shop slip printed with "No responsibility for any damage or loss to items left for repair under any circumstances" even if its own staff broke the item.',
    whyItMatters:
      'A pre-printed disclaimer or "no refund under any condition" stamp does not automatically erase consumer rights protected by law. Keep the original receipt and challenge one-sided terms before a consumer commission.',
  },
  {
    id: 'def-breach-contract',
    term: 'Breach of Contract',
    category: 'Contracts & Terms',
    alsoKnownAs: 'breaking a contract, contract default, failure to perform',
    plainMeaning:
      'When one side fails to do what a valid agreement legally promised — such as delivering goods on time, completing agreed work, or making a promised payment.',
    example:
      'You pay an advance for modular kitchen installation by a written date, and the company neither delivers nor completes the work despite repeated reminders.',
    whyItMatters:
      'Depending on the agreement and the loss caused, you may ask for completion of work, repair, a refund of advances, or compensation for losses proved.',
  },
  {
    id: 'def-product-liability',
    term: 'Product Liability',
    category: 'Violations',
    alsoKnownAs: 'defective product liability, manufacturer liability',
    plainMeaning:
      'The legal responsibility of a manufacturer, producer, or seller to pay for injury or property damage caused by a defective or unsafe product, subject to the law\'s conditions.',
    example:
      'A newly bought pressure cooker explodes because of a manufacturing defect in its safety valve, causing burns and kitchen damage.',
    whyItMatters:
      'Under the Consumer Protection Act, 2019 product liability chapter, a person harmed by a defective product can seek compensation — so preserve the product, invoice, medical records, and photos without tampering with them.',
  },
  {
    id: 'def-legal-notice',
    term: 'Legal Notice',
    category: 'Procedure',
    alsoKnownAs: 'demand notice, lawyer notice, notice letter',
    plainMeaning:
      'A formal written letter — usually prepared or sent through a lawyer — telling the other side what went wrong, what you demand, and by when they must respond.',
    example:
      'Your landlord refuses to refund a ₹40,000 security deposit, so you send a legal notice giving 15 days to return the amount before filing a recovery claim.',
    whyItMatters:
      'It creates a clear dated record and often settles disputes without a case. Ordinary consumer complaints do not always require prior notice, but special laws have strict deadlines — for example, a cheque-bounce demand notice under Section 138 of the NI Act must be sent within 30 days of the bank\'s return memo.',
  },
  {
    id: 'def-cause-of-action',
    term: 'Cause of Action',
    category: 'Procedure',
    alsoKnownAs: 'grounds of claim, cause for complaint',
    plainMeaning:
      'The chain of facts and events that gives you the legal right to file a complaint or case against someone.',
    example:
      'A shop delivers a defective television on 1 May and finally refuses any replacement in writing on 20 May. Those delivery and refusal events form the cause of action.',
    whyItMatters:
      'Courts and consumer commissions use the cause of action to decide which forum can hear the dispute and from which date the limitation period (filing deadline) is counted.',
  },
  {
    id: 'def-burden-of-proof',
    term: 'Burden of Proof',
    category: 'Procedure',
    alsoKnownAs: 'onus of proof, responsibility to prove',
    plainMeaning:
      'The responsibility to prove a disputed claim or fact with evidence. As a general rule, whoever asserts something must prove it.',
    example:
      'If you claim you paid ₹15,000 in cash for a phone repair, you bear the burden of proving payment — with a receipt, message acknowledgment, or other proof.',
    whyItMatters:
      'Knowing what you must prove tells you which bills, photos, chats, and witnesses to collect. In some situations the burden shifts or the business must produce records it controls.',
  },
  {
    id: 'def-damages',
    term: 'Damages (Compensation)',
    category: 'Court & Remedies',
    alsoKnownAs: 'compensation, monetary award, damages money',
    plainMeaning:
      'Money ordered by a court or commission to make good the actual loss, injury, or suffering caused to you by someone\'s wrongdoing or breach of duty.',
    example:
      'If a negligently fitted electrical wire causes a fire that ruins your furniture, damages can cover the proven cost of replacing the ruined furniture.',
    whyItMatters:
      'Damages aim to put you back in the financial position you would have been in without the harm. Keep bills, estimates, and medical records to show the exact amount lost.',
  },
  {
    id: 'def-negligence',
    term: 'Negligence',
    category: 'Core Concepts',
    alsoKnownAs: 'careless conduct, lack of reasonable care',
    plainMeaning:
      'Failing to take the care a reasonably careful person would take in that situation, and thereby causing harm to someone you owed a duty of care to.',
    example:
      'A maintenance worker leaves live electrical wires uncovered after repairing a meter box, and a resident gets an electric shock touching them.',
    whyItMatters:
      'To claim compensation for negligence, you generally show four things: a duty of care, a breach of that duty, a direct link to the harm caused, and actual loss or injury.',
  },
  {
    id: 'def-grievance-officer',
    term: 'Grievance Officer',
    category: 'Redressal Bodies',
    alsoKnownAs: 'complaint officer, nodal grievance contact',
    plainMeaning:
      'A designated person that an online platform or business must appoint to receive and resolve customer complaints.',
    example:
      'Your refund for a cancelled order is stuck for 20 days despite tickets to customer care, so you email the Grievance Officer named in the app\'s Contact Us or Policies page.',
    whyItMatters:
      'Under India\'s Consumer Protection (E-Commerce) Rules, platforms must acknowledge complaints within 48 hours and redress them within 1 month. Escalating to this officer creates a formal record before going to NCH 1915 or a consumer commission.',
  },
  {
    id: 'def-lok-adalat',
    term: 'Lok Adalat',
    category: 'Redressal Bodies',
    alsoKnownAs: 'people\'s court, National Lok Adalat',
    plainMeaning:
      'A free forum organized by Legal Services Authorities where disputes are settled by mutual compromise between the parties instead of a full court trial.',
    example:
      'Two neighbours or a customer and a service provider settle a pending money dispute in a National Lok Adalat organized at the district court complex.',
    whyItMatters:
      'There is no court fee, and an award passed with the parties\' consent is final and binding — it generally cannot be challenged by an ordinary appeal. Read settlement terms carefully before agreeing.',
  },
  {
    id: 'def-mediation',
    term: 'Mediation',
    category: 'Redressal Bodies',
    alsoKnownAs: 'mediator, negotiated settlement',
    plainMeaning:
      'A voluntary process where a neutral mediator helps both sides talk and reach a settlement they both accept. The mediator does not impose a judgment.',
    example:
      'After a defective appliance dispute, the seller and buyer agree in a Consumer Commission mediation session on a partial refund and free replacement.',
    whyItMatters:
      'Mediation is usually quicker, confidential, and less confrontational than litigation. You are not forced to accept terms you disagree with, and a written settlement signed by both sides is legally binding.',
  },
  {
    id: 'def-arbitration',
    term: 'Arbitration',
    category: 'Procedure',
    alsoKnownAs: 'arbitrator, private tribunal',
    plainMeaning:
      'Resolving a dispute privately before one or more arbitrators chosen under an agreement, instead of fighting the case in a regular civil court.',
    example:
      'A commercial supply contract between two businesses has an arbitration clause, so their payment dispute is heard before an arbitrator and decided by an arbitral award.',
    whyItMatters:
      'An arbitral award is enforceable like a court decree. However, as a consumer you generally cannot be deprived of your statutory Consumer Commission remedies just because a contract mentions arbitration.',
  },
  {
    id: 'def-fir',
    term: 'FIR (First Information Report)',
    category: 'Criminal & Police',
    alsoKnownAs: 'first information report, police report, zero fir',
    plainMeaning:
      'The first official record made by police when someone gives information about a cognizable offence. It starts the formal police investigation.',
    example:
      'After a house burglary, you visit the police station and give the facts of the theft; the officer records them in an FIR and gives you a signed copy.',
    whyItMatters:
      'Under BNSS Section 173 (which replaced CrPC Section 154), information can be given orally or electronically and irrespective of where the offence happened (Zero FIR). You are entitled to a copy free of cost immediately. If police refuse, write to the Superintendent of Police or approach the Magistrate.',
  },
  {
    id: 'def-cognizable',
    term: 'Cognizable vs. Non-Cognizable Offence',
    category: 'Criminal & Police',
    alsoKnownAs: 'cognizable offence, non-cognizable offence, arrest without warrant',
    plainMeaning:
      'A cognizable offence is one for which police may arrest without a warrant. For a non-cognizable offence, police cannot arrest without a warrant and cannot investigate without a Magistrate\'s order.',
    example:
      'Under the BNS First Schedule, voluntarily causing grievous hurt is cognizable, while voluntarily causing simple hurt is non-cognizable. Even theft changes classification: property below ₹5,000 is listed as non-cognizable.',
    whyItMatters:
      'For non-cognizable complaints, police record the information and refer you to a Magistrate (BNSS Section 174). Check the BNS First Schedule or ask a lawyer rather than assuming an offence is cognizable.',
  },
  {
    id: 'def-bail',
    term: 'Bail',
    category: 'Criminal & Police',
    alsoKnownAs: 'bail bond, regular bail, anticipatory bail',
    plainMeaning:
      'Temporary release of a person accused of an offence from custody on their promise — backed by a bond with or without sureties — to appear before the court as required.',
    example:
      'After being arrested in a non-bailable case, a person applies to the court for regular bail; in another case, a person fearing arrest applies for anticipatory bail before being arrested.',
    whyItMatters:
      'Bail is not an acquittal — the criminal case continues, and conditions like appearing when called and not influencing witnesses can be imposed. In bailable offences, bail is a right; for non-bailable offences, the court decides it.',
  },
  {
    id: 'def-writ',
    term: 'Writ Petition',
    category: 'Court & Remedies',
    alsoKnownAs: 'habeas corpus, mandamus, certiorari, prohibition, quo warranto',
    plainMeaning:
      'An urgent petition asking a High Court or Supreme Court to issue a special judicial order protecting rights or correcting unlawful official action.',
    example:
      'Five major writs are Habeas Corpus (bring an unlawfully detained person to court), Mandamus (order a public body to do its legal duty), Prohibition, Certiorari (quash an unlawful lower tribunal order), and Quo Warranto.',
    whyItMatters:
      'High Courts can issue writs under Article 226 for Fundamental Rights and other legal rights, while Article 32 allows moving the Supreme Court directly for Fundamental Rights.',
  },
  {
    id: 'def-injunction',
    term: 'Injunction (Stay Order)',
    category: 'Court & Remedies',
    alsoKnownAs: 'stay order, interim injunction, restraining order',
    plainMeaning:
      'A court order telling someone to stop doing a particular act (or to do a required act) either temporarily until the case is decided or permanently.',
    example:
      'A court grants a temporary injunction stopping a neighbour from building a wall across a disputed passage until the property case is heard.',
    whyItMatters:
      'Injunctions prevent harm that money cannot easily undo and preserve the current situation while a dispute is decided. Disobeying an injunction can lead to contempt of court action.',
  },
  {
    id: 'def-summons',
    term: 'Summons',
    category: 'Court & Remedies',
    alsoKnownAs: 'court summons, summons to appear, court call notice',
    plainMeaning:
      'An official document issued by a court calling a person to appear before it or file a written reply on a stated date in a case.',
    example:
      'You receive a court summons naming a recovery suit filed against you, with the courtroom, case number, and a date to appear or answer.',
    whyItMatters:
      'Never ignore a summons — read the case number and date and contact a lawyer promptly. If you do not respond, the court can proceed ex-parte (deciding the case from only the other side\'s evidence).',
  },
  {
    id: 'def-affidavit',
    term: 'Affidavit',
    category: 'Court & Remedies',
    alsoKnownAs: 'sworn statement, sworn affidavit',
    plainMeaning:
      'A written statement of facts that you formally swear or affirm to be true before an authorized person, such as a Notary Public or Oath Commissioner.',
    example:
      'To apply for free legal aid or to support a court petition, you sign an affidavit stating your income, residence, and the facts of your case, sworn before a Notary.',
    whyItMatters:
      'Affidavits are widely used to present facts in court and government applications. Deliberately swearing a false affidavit can lead to criminal action for giving false evidence, so state only facts you know are true.',
  },
  {
    id: 'def-power-of-attorney',
    term: 'Power of Attorney (PoA)',
    category: 'Property & Family',
    alsoKnownAs: 'poa, general power of attorney, special power of attorney, gpa, spa',
    plainMeaning:
      'A legal document in which you (the principal) authorize a trusted person (the attorney or agent) to act on your behalf in specified legal, financial, or property matters.',
    example:
      'An elderly parent living abroad gives a Specific (Special) Power of Attorney to their daughter to complete registration formalities for one specific flat sale.',
    whyItMatters:
      'Limit a PoA to the exact powers needed and get it properly stamped/registered where required. A PoA for a property sale does not by itself transfer ownership like a registered sale deed, and a PoA normally ends on the principal\'s death.',
  },
  {
    id: 'def-nominee-heir',
    term: 'Nominee vs. Legal Heir',
    category: 'Property & Family',
    alsoKnownAs: 'nomination, nominee, legal heirs, inheritance',
    plainMeaning:
      'A nominee is named on an account or policy to receive payouts from the institution when you die. A legal heir is someone who inherits your estate under succession law or a valid Will.',
    example:
      'A bank account names one family member as nominee, but the depositor\'s surviving spouse and other children are also legal heirs under inheritance law.',
    whyItMatters:
      'In many banking, insurance, and investment cases, naming a nominee makes fund settlement easier for the institution but does not by itself make the nominee the absolute owner overriding legal heirs (specific statutory rules can differ). Keep your Will and nominations aligned.',
  },
  {
    id: 'def-pil',
    term: 'Public Interest Litigation (PIL)',
    category: 'Court & Remedies',
    alsoKnownAs: 'pil, public interest litigation, letter petition',
    plainMeaning:
      'A case filed in a High Court or Supreme Court to protect the public interest or the rights of a group of people, rather than just one person\'s private benefit.',
    example:
      'A resident or NGO files a PIL asking the High Court to direct authorities to clear hazardous industrial waste contaminating a town\'s drinking water.',
    whyItMatters:
      'PIL relaxes the strict rule of who can file a case so people can approach court on behalf of those unable to do so themselves (sometimes even through a written letter to the court). Courts discourage frivolous or publicity-driven PILs and can penalize misuse.',
  },
];

export const CONSUMER_LAWS = [
  {
    id: 'law-cpa2019',
    title: 'Consumer Protection Act, 2019 (Overview)',
    region: 'India / Model Framework',
    category: 'Core Legislation',
    summary:
      'Establishes consumer rights, strict product liability, Central Consumer Protection Authority (CCPA) enforcement, and simplified e-filing commissions.',
    keyTakeaways: [
      'Covers both offline purchases and online e-commerce transactions.',
      'Allows consumers to file complaints from their own place of residence or work.',
      'Introduces Mediation Cells for faster amicable settlement.',
      'Holds manufacturers, service providers, and sellers accountable for product liability harm.',
    ],
    timeLimit: 'Generally 2 years from the date the dispute arose.',
  },
  {
    id: 'law-ecommerce',
    title: 'E-Commerce Consumer Protection Rules',
    region: 'Online Marketplaces',
    category: 'Digital Commerce',
    summary:
      'Requires online platforms and sellers to disclose legal names, country of origin, return/refund timelines, and dedicated Grievance Officers.',
    keyTakeaways: [
      'Marketplaces must acknowledge consumer complaints within 48 hours and aim to resolve them within 1 month.',
      'Prohibits manipulating search results or posting fake seller reviews.',
      'Bans automatic pre-ticked add-ons (consent by default) during checkout.',
      'Mandates clear cancellation and refund rules before payment.',
    ],
    timeLimit: 'Check platform return window (typically 7-30 days) + 48h grievance acknowledgment.',
  },
  {
    id: 'law-digital-payments',
    title: 'Digital Payment & Unauthorized Transaction Safeguards',
    region: 'Banking & UPI',
    category: 'Financial Protection',
    summary:
      'Regulatory rules limiting customer liability for unauthorized electronic banking transactions when reported promptly.',
    keyTakeaways: [
      'Zero liability if unauthorized fraud occurs due to bank negligence or third-party breach and you report within 3 working days.',
      'Failed UPI/ATM debits must generally be auto-reversed within prescribed T+1 to T+5 banking day windows.',
      'Unresolved bank complaints past 30 days can be escalated free to the Integrated Ombudsman.',
    ],
    timeLimit: 'Report unauthorized fraud immediately (ideally within 24-72 hours).',
  },
  {
    id: 'law-ads-darkpatterns',
    title: 'Guidelines Against Misleading Ads & Dark Patterns',
    region: 'Advertising & Apps',
    category: 'Fair Marketing',
    summary:
      'Prohibits false claims, bait advertising, unverified endorsements, and manipulative UX patterns across apps and websites.',
    keyTakeaways: [
      'Endorsers/influencers must disclose paid partnerships and verify claims reasonably.',
      'Prohibits false urgency, confirm-shaming, drip pricing, and subscription traps.',
      'Violators can face takedown orders and regulatory penalties.',
    ],
    timeLimit: 'Capture live screenshots immediately before ad campaigns end.',
  },
];

export const DECISION_GUIDES = [
  {
    id: 'dec-before-buy',
    title: 'Before You Buy Online: 5-Point Verification',
    question: 'Is this online store or deal trustworthy?',
    options: [
      {
        label: 'Verified Brand / Established Marketplace',
        pros: 'Traceable seller details, structured return portal, buyer protection.',
        risks: 'Watch out for unverified third-party sellers on large marketplaces.',
        verdict: 'Check seller ratings and return policy before paying.',
      },
      {
        label: 'Unknown Social Media Ad / Direct Transfer Only',
        pros: 'May show attractive low prices.',
        risks: 'High risk of non-delivery, counterfeit goods, or zero refund path.',
        verdict: 'Avoid prepaid direct transfers; verify domain age & physical address first.',
      },
    ],
    recommendation:
      'Always use payment methods with buyer dispute protection (Credit Card or verified gateway) and screenshot the checkout summary.',
  },
  {
    id: 'dec-negotiate-vs-escalate',
    title: 'Negotiate With Seller vs. Escalate Formally',
    question: 'Should I keep chatting with customer support or escalate now?',
    options: [
      {
        label: 'Continue Direct Support (Day 1-7)',
        pros: 'Fastest path when the company has an honest billing or shipping mistake.',
        risks: 'Support bots may stall until return or chargeback windows expire.',
        verdict: 'Use written tickets with a clear 7-day resolution deadline.',
      },
      {
        label: 'Escalate to Helpline / Bank / Ombudsman',
        pros: 'Creates regulatory accountability and preserves your legal deadlines.',
        risks: 'Requires organizing your invoice, ticket ID, and timeline first.',
        verdict: 'Escalate immediately if ignored past 7-14 days, rejected unfairly, or if fraud is involved.',
      },
    ],
    recommendation:
      'Never let polite wait 48 more hours emails push you past your card chargeback or return deadline.',
  },
  {
    id: 'dec-refund-replace-repair',
    title: 'Repair vs. Replacement vs. Full Refund',
    question: 'Which remedy makes the most sense for a faulty item?',
    options: [
      {
        label: 'Free Repair',
        pros: 'Practical for minor, easily fixed issues under active warranty.',
        risks: 'Repeated repairs can waste months if the underlying unit is faulty.',
        verdict: 'Accept repair once; insist on replacement/refund if the same defect recurs.',
      },
      {
        label: 'Replacement or Full Refund',
        pros: 'Best for Dead-on-Arrival (DOA), safety hazards, or major misrepresentation.',
        risks: 'Sellers may push store credit instead of original-payment refund.',
        verdict: 'For defective or misrepresented goods, you can insist on refund to original payment mode rather than forced store credit.',
      },
    ],
    recommendation:
      'If an item fails right out of the box or poses a safety hazard, ask for a full refund or brand-new sealed replacement-not a refurbished repair.',
  },
];

export const OFFICIAL_HELPLINES = [
  {
    id: 'help-nch',
    name: 'National Consumer Helpline (NCH - India)',
    number: '1915',
    altNumber: '1800-11-4000 (Toll-Free)',
    website: 'https://consumerhelpline.gov.in',
    availability: 'Daily Support (8:00 AM - 8:00 PM) & 24x7 Portal',
    bestFor: 'General consumer disputes, e-commerce refunds, defective products, overcharging, and misleading ads.',
    howToPrepare: 'Keep your invoice, seller name, transaction date, and prior complaint ticket ID ready.',
  },
  {
    id: 'help-cyber',
    name: 'National Cyber Crime Helpline',
    number: '1930',
    altNumber: 'Emergency Financial Fraud Desk',
    website: 'https://cybercrime.gov.in',
    availability: '24x7 Urgent Reporting',
    bestFor: 'UPI/card scams, phishing links, fake customer-care fraud, and unauthorized online money transfers.',
    howToPrepare: 'Call immediately with transaction UTR number, bank name, date/time, and scammer account/phone.',
  },
  {
    id: 'help-rbi',
    name: 'RBI Integrated Ombudsman (CMS)',
    number: '14448',
    altNumber: 'Banking & Digital Payment Disputes',
    website: 'https://cms.rbi.org.in',
    availability: 'Mon-Sat Support & 24x7 Portal',
    bestFor: 'Banks, NBFCs, credit cards, or UPI apps failing to resolve complaints within 30 days.',
    howToPrepare: 'Attach a copy of your written complaint to the bank and proof that 30 days elapsed or the reply was unsatisfactory. Under RB-IOS, 2026, file within 90 days of reply-window expiry or the last bank communication, whichever is later.',
  },
  {
    id: 'help-ejagriti',
    name: 'e-Jagriti / Consumer Commission E-Filing',
    number: 'Online Filing Portal',
    altNumber: 'District, State & National Commissions',
    website: 'https://e-jagriti.gov.in',
    availability: '24x7 Online Case Filing',
    bestFor: 'Formal legal consumer complaints when mediation or helpline escalation does not resolve the claim.',
    howToPrepare: 'Prepare indexed PDFs of the complaint memo, signed notarized affidavit (mandatory), memo of parties/synopsis per prescribed format, and numbered evidence annexures.',
  },
  {
    id: 'help-asci',
    name: 'Advertising Standards Council (ASCI)',
    number: '77100-12345 (WhatsApp)',
    altNumber: 'Self-Regulatory Ad Complaints',
    website: 'https://ascionline.in',
    availability: 'Online & WhatsApp Intake',
    bestFor: 'Reporting misleading advertisements, false claims, or undisclosed influencer promotions.',
    howToPrepare: 'Keep screenshots, video links, or exact publication date of the advertisement.',
  },
  {
    id: 'help-global',
    name: 'Outside India? Local Consumer Protection Equivalent',
    number: 'Check National Authority',
    altNumber: 'e.g., FTC (US), Citizens Advice (UK), ACCC (AU)',
    website: 'https://econsumer.gov',
    availability: 'Cross-border & Local Portals',
    bestFor: 'International online shopping disputes or finding your country\'s statutory consumer agency.',
    howToPrepare: 'Use cross-border econsumer.gov for international scams or your local ministry of consumer affairs.',
  },
];

export const BEGINNER_PATHS = {
  fraud: {
    title: 'Immediate Fraud Response Plan',
    urgency: 'Act within minutes to hours',
    steps: [
      'Call your bank fraud helpline to freeze compromised cards/accounts.',
      'Report the transaction on Cyber Crime Helpline (1930) or local cyber unit.',
      'Save UTR/transaction IDs, URLs, and chat screenshots before blocking.',
      'Submit a written chargeback/dispute ticket with your bank.',
    ],
    recommendedView: 'categories',
    recommendedItemId: 'cat-fraud',
  },
  defective: {
    title: 'Defective Item & Warranty Action Plan',
    urgency: 'Act before return window closes',
    steps: [
      'Take clear photos/videos of the defect and serial number.',
      'Submit a written return/replacement request on the seller portal.',
      'If rejected, escalate to the manufacturer Grievance Officer with your invoice.',
      'Log the dispute on National Consumer Helpline (1915) if unresolved in 7-14 days.',
    ],
    recommendedView: 'categories',
    recommendedItemId: 'cat-defective',
  },
  overcharging: {
    title: 'Overcharging & Billing Dispute Plan',
    urgency: 'Preserve bill & price proof right away',
    steps: [
      'Save the itemized invoice and photo of printed MRP or quoted checkout price.',
      'Send a written billing correction request to the store or app support.',
      'For duplicate bank/UPI charges, raise a failed-transaction dispute with your bank.',
      'Escalate unresolved excess fees to Consumer Helpline (1915).',
    ],
    recommendedView: 'categories',
    recommendedItemId: 'cat-overcharging',
  },
  misleading: {
    title: 'Misleading Ad & Misrepresentation Plan',
    urgency: 'Capture ad screenshots before they are taken down',
    steps: [
      'Capture screenshots/screen recording of the exact advertised promise.',
      'Write to the seller requesting cancellation & refund for material misrepresentation.',
      'Report deceptive ads to ASCI or consumer protection authorities.',
      'Escalate to Consumer Commission if significant financial loss occurred.',
    ],
    recommendedView: 'categories',
    recommendedItemId: 'cat-misleading',
  },
};

export const CITIZEN_RIGHTS = [
  {
    id: 'cit-equality',
    title: 'Right to Equality Before Law',
    badge: 'Citizen Right',
    group: 'equality',
    legalBasis: 'Articles 14–18, Constitution of India',
    appliesTo: 'Equality before law: all persons; equal opportunity and public access: citizens',
    inSimpleWords:
      'Nobody is above the law, and public authorities cannot treat you unfairly because of your religion, caste, sex, or place of birth.',
    summary:
      'Every citizen is entitled to equal protection of the law without unfair discrimination.',
    details:
      'Public authorities, courts, and service institutions must treat individuals fairly regardless of background, gender, or economic status. Articles 14 to 18 cover equality before law, prohibition of discrimination on grounds of religion, race, caste, sex or place of birth, equal opportunity in public employment, abolition of untouchability, and abolition of titles.',
    keyPoints: [
      'Government departments and public bodies must follow the same rules for you as for others.',
      'Shops, hotels, and public places cannot deny entry to citizens based on religion, race, caste, sex, or birthplace.',
      'Special schemes for women, children, and socially or educationally disadvantaged groups are allowed to create real equality.',
    ],
    example:
      'A citizen seeking a public certificate or filing a grievance has the same right to acknowledgment and fair process as anyone else.',
    actionTip:
      'Always request a written receipt or acknowledgment number when submitting applications to public offices.',
    whereToSeekHelp:
      'National Human Rights Commission (NHRC helpline 14433), State Human Rights Commission, concerned public department, or High Court.',
  },
  {
    id: 'cit-speech',
    title: 'Freedom of Speech and Expression',
    badge: 'Freedom',
    group: 'freedom',
    legalBasis: 'Article 19(1)(a), Constitution of India',
    appliesTo: 'Citizens of India',
    inSimpleWords:
      'You can speak, write, and share your opinions freely — including criticising the government — within reasonable limits set by law.',
    summary:
      'Citizens can express their thoughts, opinions, and ideas freely through speech, writing, print, or other lawful forms of expression.',
    details:
      'Article 19(1)(a) protects the freedom of speech and expression. It is not absolute: reasonable restrictions can be imposed in the interests of sovereignty and integrity of India, security of the State, friendly relations with foreign States, public order, decency or morality, or in relation to contempt of court, defamation, or incitement to an offence.',
    keyPoints: [
      'You may voice opinions peacefully in public, in print, or on social media.',
      'Criticising a government policy is allowed; threats, incitement to violence, and unlawful hate speech are not protected.',
      'Court orders and other people\'s reputations still apply — defamation and contempt of court remain punishable.',
    ],
    example:
      'You can write a letter to a newspaper criticising a municipal project, but you cannot spread false rumours intended to provoke violence.',
    actionTip:
      'Express views factually and peacefully, and save dated screenshots or copies if your post leads to threats or takedown notices.',
    whereToSeekHelp:
      'District Legal Services Authority (DLSA) for free legal guidance (NALSA helpline 15100) or a local advocate.',
  },
  {
    id: 'cit-assembly-association',
    title: 'Freedom to Assemble Peacefully and Form Groups',
    badge: 'Freedom',
    group: 'freedom',
    legalBasis: 'Articles 19(1)(b) and 19(1)(c)',
    appliesTo: 'Citizens of India',
    inSimpleWords:
      'Citizens can meet peacefully without weapons and form associations, clubs, or unions, subject to rules protecting public order.',
    summary:
      'Citizens have the right to hold peaceful, unarmed assemblies and to form associations or unions.',
    details:
      'Articles 19(1)(b) and 19(1)(c) protect the right to assemble peaceably and without arms and to form associations or unions. The State may impose reasonable restrictions in the interests of sovereignty, integrity of India, public order, or morality.',
    keyPoints: [
      'You can form or join a neighbourhood association, cooperative, club, or trade union.',
      'Peaceful, unarmed protests are protected, but organizers must follow local venue and permit rules.',
      'Violence, rioting, or carrying weapons turns a gathering into a punishable offence.',
    ],
    example:
      'Residents can form a welfare association and hold a peaceful demonstration about water supply, following local police rules on timing and route.',
    actionTip:
      'Check local police intimation or permission requirements before organizing a public rally and keep it peaceful and unarmed.',
    whereToSeekHelp:
      'Local police station for permit rules, DLSA free legal advice (NALSA helpline 15100), or the High Court.',
  },
  {
    id: 'cit-movement-work',
    title: 'Freedom to Move, Live, and Work Anywhere in India',
    badge: 'Freedom',
    group: 'freedom',
    legalBasis: 'Article 19(1)(d), (e) and (g)',
    appliesTo: 'Citizens of India',
    inSimpleWords:
      'Indian citizens can travel anywhere in India, live in any state or city, and choose any lawful job or business.',
    summary:
      'Citizens are free to move throughout India, reside and settle in any part of India, and practise any lawful profession, trade, or business.',
    details:
      'Articles 19(1)(d), (e), and (g) protect freedom of movement, residence, and choice of occupation for citizens. Reasonable restrictions can be imposed in the interests of the general public, for the protection of Scheduled Tribes, or by prescribing professional or technical qualifications for certain work.',
    keyPoints: [
      'You can move to another state for a job, studies, or family life without special permission.',
      'Authorities cannot bar you from entering an Indian state simply because of your language or origin.',
      'Trade licences and professional qualification rules are lawful reasonable limits.',
    ],
    example:
      'A citizen from one state can relocate to another state for work, rent a home there, and open a shop after getting the standard local trade licence.',
    actionTip:
      'If refused a trade licence or asked to leave an area, request the reason and order in writing with a reference number.',
    whereToSeekHelp:
      'Local municipal or revenue office, DLSA free legal advice (15100), or the concerned High Court.',
  },
  {
    id: 'cit-religion',
    title: 'Freedom of Religion, Belief, and Worship',
    badge: 'Freedom',
    group: 'freedom',
    legalBasis: 'Articles 25–28, Constitution of India',
    appliesTo: 'All persons in India',
    inSimpleWords:
      'Everyone is free to follow, practise, and worship according to their religion — or hold no religious belief — subject to public order, health, and morality.',
    summary:
      'Every person has freedom of conscience and the right freely to profess, practise, and propagate religion, subject to reasonable limits.',
    details:
      'Articles 25 to 28 guarantee freedom of conscience and freedom to profess, practise, and propagate religion, subject to public order, morality, health, and other Fundamental Rights. No person can be compelled to pay taxes whose proceeds are specifically used to promote a particular religion (Article 27), and no religious instruction can be given in educational institutions wholly maintained out of State funds (Article 28(1)).',
    keyPoints: [
      'You can pray, observe festivals, and follow religious customs without unlawful interference.',
      'No religious instruction is allowed in schools wholly funded and maintained by the State.',
      'Religious freedom does not override laws protecting public health, safety, and order.',
    ],
    example:
      'A student cannot be forced to attend religious instruction in a wholly State-funded school, and worship at a place of worship cannot be disrupted unlawfully.',
    actionTip:
      'Note dates, times, and witnesses of any interference and seek legal guidance before escalating publicly.',
    whereToSeekHelp:
      'Local administration or police for public order issues, NHRC (14433) or State Human Rights Commission, or DLSA (15100).',
  },
  {
    id: 'cit-life-liberty',
    title: 'Right to Life, Dignity, and Personal Liberty',
    badge: 'Fundamental Right',
    group: 'safety',
    legalBasis: 'Article 21, Constitution of India',
    appliesTo: 'All persons in India',
    inSimpleWords:
      'No one can take away your life, personal freedom, or dignity except through a fair process established by law.',
    summary:
      'No person shall be deprived of life or personal liberty except according to procedure established by law; Article 21 also protects dignity and related basic rights.',
    details:
      'Article 21 protects life and personal liberty against arbitrary deprivation. The Supreme Court has interpreted it to include connected rights such as living with dignity, privacy, bodily integrity, a clean environment, health and medical care, shelter, livelihood, education, and a speedy trial.',
    keyPoints: [
      'No official or private person can kidnap, torture, or unlawfully confine you.',
      'Your privacy and bodily integrity are protected as part of personal liberty.',
      'Emergency medical care and clean environment protections are linked to Article 21.',
    ],
    example:
      'If a person is held in unlawful private confinement or refused emergency medical stabilisation in violation of legal duties, Article 21 remedies can be sought.',
    actionTip:
      'Call 112 immediately if life or safety is in danger, then preserve medical records, complaint numbers, and witness names.',
    whereToSeekHelp:
      'Emergency helpline 112, local police, NHRC (14433) or State Human Rights Commission, and High Court for urgent protection.',
  },
  {
    id: 'cit-arrest-protection',
    title: 'Protection Against Unlawful Arrest and Detention',
    badge: 'Arrest Safeguards',
    group: 'safety',
    legalBasis: 'Articles 22 and 20(3), Constitution of India',
    appliesTo: 'All arrested persons (ordinary criminal cases)',
    inSimpleWords:
      'If you are arrested, police must tell you the reason, let you consult a lawyer, and produce you before a magistrate within 24 hours (excluding travel time).',
    summary:
      'An arrested person must be informed of the grounds of arrest, allowed to consult and be defended by a lawyer, produced before a magistrate within 24 hours, and protected against compelled self-incrimination.',
    details:
      'Article 22(1) requires informing an arrested person as soon as possible of the grounds of arrest and guarantees the right to consult and be defended by a legal practitioner of choice. Article 22(2) requires production before the nearest magistrate within 24 hours excluding journey time. Article 20(3) prohibits compelling an accused person to be a witness against themselves. Article 22(3) excludes enemy aliens and preventive detention cases from clauses (1) and (2), which follow separate rules.',
    keyPoints: [
      'Ask why you are being arrested and note the officer\'s name, rank, and police station.',
      'Contact a family member or lawyer — you have the right to consult and be defended by a lawyer of your choice.',
      'For bailable offences, release on bail is a legal right on furnishing the required bail bond.',
      'Police cannot force you to confess or keep you in custody past 24 hours without a magistrate\'s order.',
    ],
    example:
      'A person arrested at 9 AM on Tuesday must generally be produced before a magistrate by 9 AM on Wednesday (excluding journey time), not kept quietly in a lock-up for days.',
    actionTip:
      'Ask for the arrest memo, never sign a statement you do not understand, and inform family members or your lawyer immediately.',
    whereToSeekHelp:
      'Your lawyer or a family advocate immediately; District Legal Services Authority (DLSA) or NALSA helpline 15100 for free legal aid to persons in custody.',
  },
  {
    id: 'cit-digital-privacy',
    title: 'Right to Digital Safety & Data Protection',
    badge: 'Digital Citizen',
    group: 'safety',
    legalBasis: 'Article 21 (Right to Privacy) and Information Technology Act, 2000',
    appliesTo: 'All persons in India',
    inSimpleWords:
      'Your personal data, phone, and bank accounts are protected — you can report cyber fraud or misuse of your identity and demand action.',
    summary:
      'Protection against unauthorized financial access, impersonation, and misuse of personal identity documents.',
    details:
      'You have the right to report cyber fraud, unauthorized data sharing, and identity misuse to banking and cybercrime authorities. The Supreme Court recognizes informational privacy as part of the right to life and personal liberty under Article 21, and cyber offences are addressed under the Information Technology Act, 2000 and applicable criminal laws.',
    keyPoints: [
      'Nobody is allowed to hack your accounts, clone your SIM, or misuse your Aadhaar or ID documents.',
      'Call 1930 immediately after online financial fraud — fast reporting gives the best chance to freeze fraudulent transfers.',
      'Never share OTPs, PINs, or passwords with callers or links sent by SMS or messaging apps.',
    ],
    example:
      'If someone uses your ID or phone number fraudulently, you can lodge a cyber report and demand account blocks.',
    actionTip:
      'Share masked ID copies where permitted and write the purpose and date across photocopied IDs.',
    whereToSeekHelp:
      'National Cyber Crime Helpline 1930 and cybercrime.gov.in (also linked in Support), plus your bank or payment provider immediately.',
  },
  {
    id: 'cit-education',
    title: 'Right to Free and Compulsory Education',
    badge: 'Education',
    group: 'knowledge',
    legalBasis: 'Article 21A & Right to Education Act, 2009',
    appliesTo: 'All children aged 6 to 14 years',
    inSimpleWords:
      'Every child aged 6 to 14 has the right to free elementary schooling, without admission donations, screening tests, or corporal punishment.',
    summary:
      'The State must provide free and compulsory elementary education to all children aged six to fourteen under Article 21A and the Right to Education Act, 2009.',
    details:
      'Article 21A directs the State to provide free and compulsory education to all children of the age of six to fourteen years. The Right to Education Act, 2009 prohibits capitation fees, screening procedures for admission (Section 13), holding back or expelling children before completion of elementary education (Section 16), and corporal punishment or mental harassment (Section 17). Section 12(1)(c) also reserves 25% of entry-level seats in many private unaided schools for children from economically weaker sections and disadvantaged groups.',
    keyPoints: [
      'Children aged 6 to 14 cannot be made to pay fees or charges that block their elementary education.',
      'Schools cannot conduct admission screening tests or demand capitation fees for regular admissions.',
      'A child admitted to school cannot be held back in a class or expelled before completing elementary education (Class 8).',
      'Eligible families can apply for the 25% EWS/disadvantaged quota seats in covered private unaided schools.',
    ],
    example:
      'A parent applying under the 25% EWS quota in an unaided private school can file an application with address and income proof instead of paying a donation.',
    actionTip:
      'Keep birth and address certificates ready and check your state or district education department\'s official RTE admission schedule.',
    whereToSeekHelp:
      'District Education Officer (DEO) or Block Education Officer, State Commission for Protection of Child Rights, or Childline 1098 for a child in distress.',
  },
  {
    id: 'cit-rti',
    title: 'Right to Information & Transparency',
    badge: 'Transparency',
    group: 'knowledge',
    legalBasis: 'Right to Information Act, 2005',
    appliesTo: 'Citizens of India',
    inSimpleWords:
      'Citizens can ask government departments for official records and reasons for delays, and get a reply within a legal time limit.',
    summary:
      'Right to seek official records, timelines, and status updates from public authorities.',
    details:
      'Transparency laws empower citizens to ask public departments why a service is delayed or how public rules apply to their application. Under Section 7(1) of the Right to Information Act, 2005, information must ordinarily be provided within 30 days of receipt of the request, or within 48 hours where the information concerns the life or liberty of a person.',
    keyPoints: [
      'Address your application to the Public Information Officer (PIO) of the department holding the record.',
      'Normal requests must be answered within 30 days; requests about life or liberty within 48 hours.',
      'If there is no reply in time or the reply is unsatisfactory, you can file a First Appeal (usually within 30 days).',
    ],
    example:
      'If a municipal application or pension file stalls for months, you can file a formal information request for its current status.',
    actionTip:
      'Keep your original application reference number handy before filing an information request.',
    whereToSeekHelp:
      'Departmental Public Information Officer (PIO), First Appellate Authority, State Information Commission, Central Information Commission, or rti.gov.in for central departments.',
  },
  {
    id: 'cit-fair-hearing',
    title: 'Right to Fair Hearing & Legal Aid',
    badge: 'Access to Justice',
    group: 'justice',
    legalBasis: 'Article 39A & Legal Services Authorities Act, 1987',
    appliesTo: 'Fair hearing for all; free legal aid for eligible categories',
    inSimpleWords:
      'You have the right to know the case against you and present your side before an impartial judge — with a free lawyer from the state if you qualify.',
    summary:
      'Right to present your side calmly, inspect claims against you, and access free legal aid if eligible.',
    details:
      'Legal Services Authorities provide free legal counseling and representation to eligible persons so cost does not block access to justice. Section 12 of the Legal Services Authorities Act, 1987 covers categories such as women and children, members of Scheduled Castes and Scheduled Tribes, persons with disabilities, persons in custody, victims of trafficking or mass disasters, industrial workmen, and persons within prescribed income limits. Services are free of charge to eligible beneficiaries.',
    keyPoints: [
      'A fair hearing means proper notice, an opportunity to present your evidence, and a decision by an impartial authority.',
      'Eligible persons get free legal aid and lawyers — applying for legal aid at a DLSA office costs nothing.',
      'Lok Adalats offer free, faster settlement of suitable disputes without court fees on cases withdrawn.',
    ],
    example:
      'Before a consumer or labor dispute escalates, mediation and legal aid clinics help citizens understand procedures without heavy fees.',
    actionTip:
      'Check District Legal Services Authority (DLSA) or NALSA clinics if you need free procedural guidance.',
    whereToSeekHelp:
      'District Legal Services Authority (DLSA) at the district court complex, Taluk Legal Services Committee (TLSC), or NALSA toll-free helpline 15100.',
  },
  {
    id: 'cit-remedies',
    title: 'Right to Approach Courts When Fundamental Rights Are Violated',
    badge: 'Remedies',
    group: 'justice',
    legalBasis: 'Article 32 (Supreme Court) & Article 226 (High Courts)',
    appliesTo: 'Any person whose Fundamental Rights are violated',
    inSimpleWords:
      'If your fundamental rights are violated, you can approach the High Court or Supreme Court directly for special court orders called writs.',
    summary:
      'Fundamental Rights are judicially enforceable: affected persons can seek writs and orders from High Courts (Article 226) or the Supreme Court (Article 32).',
    details:
      'Article 32 guarantees the right to move the Supreme Court for enforcement of Fundamental Rights and empowers it to issue directions, orders, or writs. Article 226 empowers High Courts to issue writs for the enforcement of Fundamental Rights and for any other purpose. Common writs include Habeas Corpus (produce an unlawfully detained person), Mandamus (command a public authority to perform a legal duty), Prohibition, Certiorari, and Quo Warranto.',
    keyPoints: [
      'Habeas Corpus asks the court to have an unlawfully detained person brought before the judge.',
      'Mandamus directs a public authority to carry out a legal duty it has refused or failed to perform.',
      'High Courts can protect Fundamental Rights and also other legal rights through Article 226.',
    ],
    example:
      'If a family member is unlawfully detained, relatives or a friend can file a Habeas Corpus petition in the High Court so the court can check the detention.',
    actionTip:
      'Collect dated proof (orders, FIR receipts, letters, medical records) and consult a lawyer or Legal Aid office quickly to choose the correct writ.',
    whereToSeekHelp:
      'A practising advocate, DLSA Legal Aid office (NALSA helpline 15100), or High Court Legal Services Committee (HCLSC).',
  },
];

export const CITIZEN_RESPONSIBILITIES = [
  {
    id: 'cresp-law',
    title: 'Respect Laws & Public Order',
    badge: 'Civic Duty',
    summary:
      'Follow civic rules, safety regulations, and lawful procedures while exercising your rights.',
    details:
      'Using peaceful, documented legal channels strengthens your position and ensures authorities take your complaint seriously.',
    example:
      'Using official escalation portals and written notices rather than confrontational disputes protects your legal standing.',
    actionTip:
      'Keep all communications respectful, factual, and properly dated.',
    group: 'law-safety',
    kind: 'Legal Duty & Fundamental Value',
    inSimpleWords:
      'Obey valid laws even when no police officer is watching, follow rules on queues, noise, and public spaces, and settle disagreements through lawful, peaceful channels instead of violence.',
    legalBasis:
      'Article 51A(i) (safeguard public property and abjure violence); Bharatiya Nyaya Sanhita (BNS), 2023; local municipal and public-order laws',
    appliesTo:
      'Ordinary public laws bind everyone in India; Article 51A Fundamental Duties apply specifically to citizens of India',
    keyPoints: [
      'Follow noise limits, public-queuing rules, local municipal bye-laws, and valid court orders.',
      'Protests and grievances must be peaceful — Article 51A(i) reminds citizens to abjure violence.',
      'If you believe an official order is unlawful, challenge it in writing or before a court rather than by physical confrontation.',
    ],
    consequenceIfIgnored:
      'Breaking ordinary laws can bring fines, detention, or prosecution; rioting, vandalism, or obstructing public servants in lawful duty can result in criminal charges and imprisonment.',
  },
  {
    id: 'cresp-cyber',
    title: 'Practice Cyber Hygiene & Protect Credentials',
    badge: 'Digital Duty',
    summary:
      'Never share OTPs, PINs, passwords, or remote-access permissions with callers or unknown links.',
    details:
      'Protecting credentials reduces fraud risk and demonstrates due care when disputing unauthorized transactions.',
    example:
      'Verify official domain names before entering card details or calling customer support numbers.',
    actionTip:
      'Use official banking apps rather than links received via SMS or WhatsApp.',
    group: 'digital-civic',
    kind: 'Legal & Personal Security Duty',
    inSimpleWords:
      'Keep your passwords, PINs, and one-time passwords (OTPs) secret — genuine bank staff or police will never ask for them. Never click unknown links or install screen-sharing apps for callers.',
    legalBasis:
      'Information Technology Act, 2000 (cyber fraud and identity offences); RBI and bank customer-safety advisories on OTPs, PINs, and passwords',
    appliesTo:
      'Anyone using a bank account, UPI, card, smartphone, email, or social media account',
    keyPoints: [
      'Banks, RBI, and police never ask you to read out an OTP, PIN, or CVV over a phone call.',
      'Never install screen-sharing or remote-access apps because a caller claiming to be customer care or an officer told you to.',
      'Use strong unique passwords and app lock or two-factor login, and block your SIM immediately if your phone is lost.',
      'Report financial cyber fraud at once by calling 1930 and informing your bank through its official helpline.',
    ],
    consequenceIfIgnored:
      'Sharing credentials is how most account takeovers happen, and customer liability in unauthorized-transaction rules depends on prompt reporting and negligence. Hacking or using someone else\'s credentials is itself a criminal offence under the IT Act.',
  },
  {
    id: 'cresp-truth',
    title: 'Report Accurate Facts Without Fabrication',
    badge: 'Civic Integrity',
    summary:
      'Submit genuine, unaltered records and avoid filing false or retaliatory complaints.',
    details:
      'Accurate complaints speed up mediation and keep public redressal systems effective for everyone.',
    example:
      'Double-check transaction dates, invoice totals, and prior ticket IDs before submitting a grievance.',
    actionTip:
      'Attach unedited screenshots and original PDFs whenever possible.',
    group: 'digital-civic',
    kind: 'Legal Duty & Civic Integrity',
    inSimpleWords:
      'Tell the truth in complaints, affidavits, and police statements, submit unedited proof, and check facts before forwarding news online. False complaints and forged documents are crimes.',
    legalBasis:
      'Bharatiya Nyaya Sanhita (BNS), 2023 (false information, false evidence, and forgery offences); Bharatiya Sakshya Adhiniyam, 2023 (court evidence)',
    appliesTo:
      'Anyone making complaints, police statements, court affidavits, or public or online posts',
    keyPoints: [
      'Never create or submit forged bills, fake medical papers, or edited screenshots to claim money or benefits.',
      'Verify health, disaster, and election news with official sources before forwarding it to family groups.',
      'Use scientific temper (Article 51A(h)): question rumours, check evidence, and correct false posts you shared earlier.',
      'Never swear a false affidavit — deliberately false statements on oath can lead to prosecution for false evidence.',
    ],
    consequenceIfIgnored:
      'Giving false information to a public servant, filing a false complaint to cause injury, forgery, or giving false evidence can lead to imprisonment and fines under the BNS — and false benefit claims can also require repayment.',
  },
  {
    id: 'cresp-constitution',
    title: 'Respect the Constitution, Flag & National Anthem',
    badge: 'Article 51A(a)',
    summary:
      'Abide by the Constitution and respect its ideals and institutions, the National Flag, and the National Anthem.',
    details:
      'Article 51A(a) calls on every citizen of India to abide by the Constitution and respect its ideals and institutions, the National Flag, and the National Anthem. Everyday respect includes following constitutional values, handling the Tricolour with dignity under the Flag Code, and never stopping an assembly from singing the Anthem.',
    example:
      'At a public ceremony, people stand respectfully as the National Anthem is sung, and an organizer folds the Tricolour cleanly without letting it touch the ground.',
    actionTip:
      'Learn basic Flag Code rules before hoisting the Tricolour, store flags cleanly, and stand respectfully when the National Anthem is played.',
    group: 'constitution',
    kind: 'Fundamental Duty',
    inSimpleWords:
      'Follow the Constitution and respect the National Flag and National Anthem. Simple habits — like not letting the Flag touch the ground and standing respectfully during the Anthem — show that respect.',
    legalBasis:
      'Constitution of India, Article 51A(a); Prevention of Insults to National Honour Act, 1971 (Sections 2 and 3); Flag Code of India',
    appliesTo: 'Every citizen of India',
    keyPoints: [
      'Do not burn, trample, mutilate, or deliberately deface the National Flag or the Constitution in public view.',
      'Do not let the Flag trail on the ground or use it as a handkerchief, napkin, cushion cover, or costume below the waist.',
      'Never intentionally prevent the singing of the National Anthem or cause a disturbance to an assembly singing it.',
      'Lawful criticism of the Constitution or Flag with a view to seeking change by constitutional means is expressly not an offence under Section 2, Explanation 1.',
    ],
    consequenceIfIgnored:
      'Publicly insulting the National Flag or Constitution, or intentionally preventing or disturbing the singing of the National Anthem, is punishable under Sections 2 and 3 of the 1971 Act (imprisonment up to three years, fine, or both), and certain convictions carry electoral disqualification.',
  },
  {
    id: 'cresp-harmony',
    title: 'Promote Harmony & Respect Dignity of Women',
    badge: 'Article 51A(e)',
    summary:
      'Promote harmony and common brotherhood across religious, linguistic, and regional differences, and renounce practices derogatory to the dignity of women.',
    details:
      'Article 51A(e) asks every citizen to promote harmony and the spirit of common brotherhood among all people of India, transcending religious, linguistic, regional, or sectional diversities, and to renounce practices derogatory to the dignity of women. Respect for human dignity is also reflected in everyday non-discrimination and anti-harassment laws.',
    example:
      'During a neighbourhood dispute or festival planning, residents refuse to forward communal rumours and make sure women have an equal voice and safety in community meetings.',
    actionTip:
      'Stop hate or harassment in your circle when safe to do so, refuse to forward divisive forwards, and report organized threats or harassment to police (call 112 in an emergency).',
    group: 'constitution',
    kind: 'Fundamental Duty',
    inSimpleWords:
      'Get along peacefully with people of every religion, language, region, and background, and never treat women as inferior or accept insults, dowry demands, or harassment against them.',
    legalBasis:
      'Constitution of India, Article 51A(e); Bharatiya Nyaya Sanhita (BNS), 2023 provisions against promoting enmity and offences against women',
    appliesTo: 'Every citizen of India',
    keyPoints: [
      'Never forward hate speeches, doctored communal videos, or calls for violence against any group.',
      'Speak against dowry demands, stalking, eve-teasing, and workplace harassment rather than dismissing them as jokes.',
      'Use mediation, legal aid (NALSA 15100), or police channels to resolve friction instead of street confrontations.',
    ],
    consequenceIfIgnored:
      'Article 51A(e) is a constitutional duty rather than a standalone crime, but promoting enmity between groups, rioting, stalking, or harassment are criminal offences under penal laws and can bring imprisonment and fines.',
  },
  {
    id: 'cresp-unity-heritage',
    title: 'Uphold Unity, Integrity & Cultural Heritage',
    badge: 'Article 51A(b), (c) & (f)',
    summary:
      'Uphold and protect the sovereignty, unity, and integrity of India, cherish freedom-struggle ideals, and preserve the rich heritage of our composite culture.',
    details:
      'Articles 51A(b), (c), and (f) call on citizens to cherish the ideals that inspired the national freedom struggle, uphold India\'s sovereignty, unity, and integrity, and value and preserve the rich heritage of our composite culture. This includes caring for monuments, diverse languages, arts, and shared historical memory.',
    example:
      'Visitors to an old fort refuse to carve names into its walls, and families support local crafts, folk arts, and regional literature alongside learning other languages.',
    actionTip:
      'Follow monument visitor rules, report vandalism of protected sites to local authorities, and take part in peaceful civic and cultural activities that bring communities together.',
    group: 'constitution',
    kind: 'Fundamental Duty',
    inSimpleWords:
      'Stand for India\'s unity and sovereignty, keep alive freedom-struggle ideals, and protect shared monuments, languages, arts, and traditions so they are not damaged or lost.',
    legalBasis:
      'Constitution of India, Article 51A(b), (c) and (f); Ancient Monuments and Archaeological Sites and Remains Act, 1958 (for protected monuments)',
    appliesTo: 'Every citizen of India',
    keyPoints: [
      'Never paint graffiti on or scratch protected monuments, museums, or public heritage buildings.',
      'Respect every Indian language and regional culture — diversity strengthens rather than weakens national unity.',
      'Reject violence or intimidation aimed at dividing communities or threatening the integrity of the nation.',
    ],
    consequenceIfIgnored:
      'Defacing or damaging protected monuments is a punishable offence under heritage laws and penalties for unauthorized alterations, while violent acts threatening sovereignty and integrity are prosecuted under penal and national security laws.',
  },
  {
    id: 'cresp-road-safety',
    title: 'Follow Traffic Rules, Helmets & Seat Belts',
    badge: 'Motor Vehicles Act',
    summary:
      'Obey speed limits and traffic signals, wear helmets on two-wheelers and seat belts in cars, and never drive under the influence of alcohol or drugs.',
    details:
      'The Motor Vehicles Act, 1988 makes road safety a binding legal duty, not just good advice. Section 128 limits pillion riding on two-wheelers, Section 129 requires protective headgear (subject to statutory exemptions), and Section 194B penalizes driving without seat belts or carrying unrestrained passengers.',
    example:
      'Before a scooter ride, both rider and pillion rider strap on ISI-marked helmets; in a car, the driver checks that every passenger is belted and a child under 14 is properly secured.',
    actionTip:
      'Buckle up on every seat before moving, wear a securely fastened helmet, never hold a phone while driving, and plan a sober driver or cab instead of driving after drinking.',
    group: 'law-safety',
    kind: 'Legal Duty',
    inSimpleWords:
      'Road rules keep people alive. Wear a helmet on a two-wheeler, wear a seat belt in a car, follow traffic lights and speed limits, carry only one pillion rider, and never drink and drive.',
    legalBasis:
      'Motor Vehicles Act, 1988 — Sections 128, 129, 184, 185, 194B, 194C and 194D; Central Motor Vehicles Rules, 1989',
    appliesTo: 'Drivers, riders, pillion riders, and vehicle owners',
    keyPoints: [
      'Protective headgear is required by Section 129 for motorcycle riders and pillion riders above four years (subject to statutory exemptions) and must be securely fastened.',
      'Section 194B covers driver and passenger seat belts and requires a safety belt or child restraint system for children under 14.',
      'Do not carry more than one pillion rider on a motorcycle or overload vehicles (Sections 128 and 194C).',
      'Give way to ambulances and fire-fighting vehicles whenever it is safe to do so.',
    ],
    consequenceIfIgnored:
      'Statutory fines under Sections 194B and 194D are ₹1,000 (with possible licence disqualification up to three months under Section 194D), while dangerous or drink driving (Sections 184–185) and causing injury or death carry heavier fines, imprisonment, and criminal prosecution.',
  },
  {
    id: 'cresp-report-offences',
    title: 'Report Crimes & Protect Children from Abuse',
    badge: 'POCSO Mandatory Reporting',
    summary:
      'Report knowledge or apprehension of child sexual offences to police under the POCSO Act, and respect lawful court summonses and judicial processes.',
    details:
      'Section 19 of the POCSO Act, 2012 puts a legal duty on any person — adult or child — who has knowledge that a POCSO offence has been committed, or an apprehension that one is likely to be committed, to inform the Special Juvenile Police Unit or local police. Reports made in good faith carry no civil or criminal liability.',
    example:
      'A teacher or neighbour learns a child is being sexually abused and promptly calls 112 or informs local police, making sure an entry number is given and the complaint is read back.',
    actionTip:
      'Call 112 (police emergency) or Childline 1098 to report child abuse and request the Special Juvenile Police Unit or local police. Note the entry number and keep the child safe without confronting the accused yourself.',
    group: 'law-safety',
    kind: 'Statutory Legal Duty',
    inSimpleWords:
      'The law makes mandatory reporting of child sexual abuse a duty: if you know or suspect a child is being sexually abused or is about to be, you must tell police. Also respect court summonses.',
    legalBasis:
      'Protection of Children from Sexual Offences (POCSO) Act, 2012 — Sections 19, 20 and 21',
    appliesTo:
      'Any person (including a child) with knowledge or apprehension of an offence; Section 20 also covers media, hotels, hospitals, studios and similar staff',
    keyPoints: [
      'Reports must be given an entry number, recorded in writing, and read over to the informant (Section 19(2)).',
      'Police must arrange care and protection within 24 hours if the child needs it and report to the Child Welfare Committee and Special Court within 24 hours (Section 19(5)–(6)).',
      'A child is exempt from punishment for failing to report under Section 21 — never punish a child for not disclosing abuse sooner.',
      'In civil or criminal court matters, read every summons carefully and appear or reply on the stated date — ignoring it can lead to ex-parte orders.',
    ],
    consequenceIfIgnored:
      'Under POCSO Section 21, failing to report or record an offence can bring imprisonment up to six months, fine, or both (and up to one year plus fine for a company or institution head failing to report about a subordinate). A child is never punished under Section 21.',
  },
  {
    id: 'cresp-taxes',
    title: 'Pay Taxes & File Returns Honestly',
    badge: 'Income Tax',
    summary:
      'Pay lawful taxes you owe, file income-tax returns on time where required, and declare true income without hiding earnings or claiming fake deductions.',
    details:
      'Under the Income-tax Act, 1961, an individual must file a return of income when total income before specified deductions and exemptions exceeds the basic exemption limit, and in certain special situations even below it — such as holding foreign assets or crossing notified high-value transaction thresholds. Taxes fund public roads, courts, defence, health, and schools.',
    example:
      'A salaried person with side freelance income matches Form 16 with the AIS statement, reports both incomes, pays self-assessment tax, and files and verifies the ITR before the due date.',
    actionTip:
      'Use only the official Income-tax e-Filing portal, verify your filed return within the allowed period (normally 30 days via Aadhaar OTP or EVC), and keep your ITR acknowledgement safely.',
    group: 'tax-honesty',
    kind: 'Legal Duty',
    inSimpleWords:
      'If your income crosses the taxable limit or you meet special filing rules, paying tax and filing your income-tax return on time is the law — not optional. Declare real income, not fake figures.',
    legalBasis:
      'Income-tax Act, 1961 — Section 139(1) (due date and return of income), Section 234A (interest for default), Section 234F (fee for default); GST laws where applicable',
    appliesTo:
      'Individuals and entities required to pay tax or file returns under the Income-tax Act (thresholds and dates are set by the Act and Finance Acts)',
    keyPoints: [
      'Filing is mandatory in certain special cases even below the basic exemption limit, such as foreign assets or specified high-value transactions.',
      'Section 139(1) sets 31 July for ordinary non-audit individual taxpayers and other dates for audit cases — confirm the current notified due date before filing.',
      'An uploaded return that is not verified in time is treated as invalid, so complete verification just like filing itself.',
    ],
    consequenceIfIgnored:
      'Late filing can attract interest under Section 234A (1% per month on unpaid tax), a late fee under Section 234F, and loss of the right to carry forward certain losses, alongside penalties or prosecution for deliberate tax evasion.',
  },
  {
    id: 'cresp-bribery',
    title: 'Refuse Bribery & Report Demands',
    badge: 'Anti-Corruption',
    summary:
      'Do not offer or promise bribes to get public work done improperly, and report bribe demands instead of paying silently.',
    details:
      'The Prevention of Corruption Act, 1988 punishes both sides of bribery: Section 7 covers public servants accepting undue advantage for improper or dishonest performance of duty, and Section 8 covers giving or promising an undue advantage to induce a public servant to perform a public duty improperly.',
    example:
      'A citizen applying for a licence refuses a middleman\'s demand for "speed money", pays only the official fee on the government portal, and saves the digital receipt.',
    actionTip:
      'Insist on an official receipt for every fee. Report bribe demands to the department\'s Vigilance Officer, the Central Vigilance Commission (for central government bodies), or your state Anti-Corruption Bureau — and keep date, amount, and name notes.',
    group: 'tax-honesty',
    kind: 'Legal Duty',
    inSimpleWords:
      'Never give money or gifts to make an official bend rules or do illegal work. Giving a bribe is a crime too — and if someone forces you to pay, there is a strict 7-day rule for reporting it.',
    legalBasis:
      'Prevention of Corruption Act, 1988 — Section 7 (public servant being bribed), Section 8 (bribing a public servant) and Section 2(d) (undue advantage)',
    appliesTo:
      'Any person dealing with public servants — bribe-givers as well as bribe-takers can be punished',
    keyPoints: [
      'Even promising to give a bribe is covered by Section 8 — the official does not have to accept or act on it first.',
      'Undue advantage is not only cash: it includes gifts and gratifications other than legal remuneration.',
      'Special proviso for someone compelled to pay: Section 8\'s exception applies ONLY if they report the matter to a law enforcement or investigating agency within 7 days of giving the money.',
      'If the police are part of the trap investigation, giving money after informing law enforcement to assist investigation is protected under Section 8(2).',
    ],
    consequenceIfIgnored:
      'Bribing a public servant under Section 8 is punishable with imprisonment up to seven years, fine, or both (and a commercial organisation can be fined). A compelled bribe-giver loses the statutory exception by failing to report within 7 days.',
  },
  {
    id: 'cresp-child-education',
    title: 'Educate Children Aged 6 to 14',
    badge: 'Article 51A(k)',
    summary:
      'Parents and guardians must provide opportunities for education to their child or ward between the ages of six and fourteen years.',
    details:
      'Article 51A(k), inserted by the Constitution (Eighty-sixth Amendment) Act, 2002, places a Fundamental Duty on every parent or guardian to provide opportunities for education to their child or ward between the ages of six and fourteen. It goes hand in hand with the child\'s Fundamental Right to free and compulsory education under Article 21A and the Right to Education (RTE) Act, 2009.',
    example:
      'A family enrols their 7-year-old in school and supports daily attendance instead of keeping the child at home for domestic work or daily-wage labour.',
    actionTip:
      'Enrol every child or ward aged 6 to 14 in school on time, follow up on absences with the teacher or school management committee, and call Childline 1098 or approach local education authorities if a child is out of school.',
    group: 'community',
    kind: 'Fundamental Duty (Parents & Guardians)',
    inSimpleWords:
      'If you are a parent or guardian, giving your child aged 6 to 14 the chance to go to school is your constitutional duty. School comes before child labour or chores that keep a child out of class.',
    legalBasis:
      'Constitution of India, Article 51A(k) and Article 21A; Right of Children to Free and Compulsory Education (RTE) Act, 2009',
    appliesTo:
      'Parents and guardians of a child or ward aged 6 to 14 — the duty lies on adults, never on the child',
    keyPoints: [
      'RTE rules prohibit admission screening tests and prohibit holding back or expelling children before completing elementary education.',
      'Free textbooks, meals, and RTE entitlements support schooling — ask the school or local education officer what benefits apply.',
      'Never blame or punish a child for poverty-related schooling barriers; adults and the State carry the responsibility to fix access.',
    ],
    consequenceIfIgnored:
      'Depriving a child of elementary education violates their Fundamental Right under Article 21A and can bring intervention by child-rights commissions and courts to secure admission. Sending children into prohibited or hazardous child labour attracts separate criminal penalties under labour laws.',
  },
  {
    id: 'cresp-environment-property',
    title: 'Protect Environment & Public Property',
    badge: 'Article 51A(g) & (i)',
    summary:
      'Protect and improve forests, lakes, rivers, wildlife, and the natural environment, have compassion for living creatures, and safeguard public property.',
    details:
      'Article 51A(g) asks citizens to protect and improve the natural environment including forests, lakes, rivers, and wildlife and to have compassion for living creatures. Article 51A(i) calls on them to safeguard public property. Buses, railways, roads, parks, and public hospitals belong to everyone.',
    example:
      'A resident segregates household waste, never pours chemicals or trash into a neighbourhood pond, and reports a damaged streetlight or leaking public pipe to the municipal complaint line.',
    actionTip:
      'Segregate wet and dry waste, avoid single-use plastics in public water bodies, use municipal complaint apps for damaged public utilities, and discourage vandalism during rallies.',
    group: 'community',
    kind: 'Fundamental Duty',
    inSimpleWords:
      'Care for nature — trees, rivers, lakes, and animals — and do not damage public things like buses, trains, roads, and parks. Shared spaces only work when everyone looks after them.',
    legalBasis:
      'Constitution of India, Article 51A(g) and (i); Environment (Protection) Act, 1986; Wildlife (Protection) Act, 1972; Prevention of Damage to Public Property Act, 1984',
    appliesTo: 'Every citizen of India',
    keyPoints: [
      'Do not dump garbage, sewage, or chemicals into lakes, rivers, wells, or stormwater drains, and avoid open garbage burning.',
      'Never harm or trade in protected wildlife or fell protected trees without lawful permission.',
      'Do not break bus windows, damage railway property, deface public walls, or steal public cables and fittings.',
    ],
    consequenceIfIgnored:
      'Polluting water, air, or land and harming protected wildlife can bring statutory penalties, prosecution, and closure or restoration orders. Deliberately damaging public property is a criminal offence under penal and public-property damage laws and can lead to fines, imprisonment, and recovery of damage costs.',
  },
];

export const LEGAL_DOCUMENT_TEMPLATES = [
  {
    id: 'doc-refund-notice',
    title: 'Defective Product / Refund Notice Letter',
    category: 'Consumer Complaints',
    summary:
      'Formal written notice to a seller or brand requesting repair, replacement, or refund within a clear deadline.',
    fieldsNeeded: 'Your Name, Seller Name, Order/Invoice ID, Purchase Date, Amount, Defect Details',
    templateText: `Subject: Formal Grievance & Refund/Replacement Request - Order #[ORDER_ID]

To,
The Grievance Officer / Customer Support Manager,
[SELLER_OR_COMPANY_NAME]

Dear Sir/Madam,

I am writing to formally report an issue regarding my purchase of [PRODUCT_OR_SERVICE] made on [PURCHASE_DATE] vide Invoice/Order No. [ORDER_ID] for an amount of [AMOUNT].

Issue Details:
[DESCRIBE_DEFECT_OR_ISSUE_CLEARLY]

Despite contacting customer support on [PRIOR_CONTACT_DATE] (Ticket #[TICKET_ID]), the issue remains unresolved.

Under applicable consumer protection principles, I request a [FULL REFUND / FREE REPLACEMENT] within 14 days of receiving this notice. Copies of the invoice and supporting photographs are attached.

Please treat this as a formal written notice prior to escalation before the National Consumer Helpline / Consumer Commission.

Sincerely,
[YOUR_NAME]
Phone: [YOUR_PHONE]
Email: [YOUR_EMAIL]
Date: [TODAY_DATE]`,
  },
  {
    id: 'doc-cyber-dispute',
    title: 'Unauthorized Transaction / Cyber Fraud Bank Dispute',
    category: 'Cybercrime',
    summary:
      'Urgent written intimation to your bank or card issuer disputing an unauthorized debit or scam payment.',
    fieldsNeeded: 'Account/Card Last 4 Digits, Transaction UTR/ID, Date & Time, Amount, Cyber Crime Ack No.',
    templateText: `Subject: URGENT - Unauthorized Transaction Dispute & Chargeback Request (UTR #[UTR_NUMBER])

To,
The Branch Manager / Fraud Dispute Desk,
[BANK_NAME]

Dear Sir/Madam,

I wish to immediately report an unauthorized / fraudulent transaction on my account/card ending with [LAST_4_DIGITS]:

- Transaction Date & Time: [TRANSACTION_DATETIME]
- Transaction Reference / UTR: [UTR_NUMBER]
- Amount Debited: [AMOUNT]
- Mode: [UPI / CREDIT CARD / DEBIT CARD / NETBANKING]

I did not authorize this transaction / I was induced by deceptive impersonation and reported the incident promptly on [REPORT_DATE] (Cyber Crime Ack No.: [CYBER_ACK_NO]).

Kindly place an immediate hold/dispute on this transaction, initiate chargeback/reversal proceedings as per regulatory zero-liability/limited-liability norms, and provide a written complaint reference number.

Sincerely,
[YOUR_NAME]
Registered Mobile: [YOUR_PHONE]
Date: [TODAY_DATE]`,
  },
  {
    id: 'doc-overcharge-notice',
    title: 'Overcharging / Billing Correction Request',
    category: 'Overcharging & Hidden Fees',
    summary:
      'Clear template to challenge billing above printed MRP, hidden checkout fees, or duplicate charges.',
    fieldsNeeded: 'Store/Platform Name, Bill Number, Printed MRP/Quoted Price, Billed Amount, Excess Difference',
    templateText: `Subject: Request for Refund of Excess Amount Charged - Bill #[BILL_NO]

To,
The Billing Manager / Support Team,
[BUSINESS_NAME]

Dear Sir/Madam,

On [PURCHASE_DATE], I purchased [ITEM_OR_SERVICE] vide Bill/Invoice No. [BILL_NO]. While the printed MRP / displayed checkout price was [ACTUAL_PRICE], I was billed [CHARGED_AMOUNT], resulting in an excess charge of [EXCESS_AMOUNT].

Charging above MRP or adding unauthorized fees violates fair pricing and consumer transparency rules. I have attached a copy of the itemized bill along with a photograph of the printed price/MRP.

Kindly refund the excess amount of [EXCESS_AMOUNT] to my original payment mode within 7 business days and confirm via email.

Sincerely,
[YOUR_NAME]
Contact: [YOUR_PHONE]
Date: [TODAY_DATE]`,
  },
  {
    id: 'doc-workplace-dues',
    title: 'Workplace Unpaid Salary / Relieving Letter Request',
    category: 'Workplace Issues',
    summary:
      'Professional written representation to HR/Management requesting pending salary, full-and-final settlement, or experience letter.',
    fieldsNeeded: 'Employee Name, Employee ID, Designation, Last Working Day, Pending Dues Details',
    templateText: `Subject: Formal Request for Release of Pending Salary / Full & Final Settlement - [EMPLOYEE_ID]

To,
Head of Human Resources / Management,
[COMPANY_NAME]

Dear Sir/Madam,

I served as [DESIGNATION] (Employee ID: [EMPLOYEE_ID]) until my last working day on [LAST_WORKING_DAY]. All handover formalities were duly completed.

As of today, my salary for [MONTH_OR_PERIOD] / Full & Final Settlement amount of [AMOUNT] along with my relieving and experience letters remain pending beyond the agreed timeline.

I kindly request you to release the pending dues and issue the relieving documents within 10 working days and confirm the disbursement schedule in writing.

Sincerely,
[YOUR_NAME]
Phone: [YOUR_PHONE]
Email: [YOUR_EMAIL]
Date: [TODAY_DATE]`,
  },
  {
    id: 'doc-public-grievance',
    title: 'Public Service Delay / Civic Grievance Letter',
    category: 'Public Services',
    summary:
      'Structured follow-up representation for delayed civic certificates, municipal repairs, or utility billing errors.',
    fieldsNeeded: 'Department Name, Application/Docket Number, Submission Date, Issue Description',
    templateText: `Subject: Follow-Up on Pending Public Service Request - Application/Docket #[DOCKET_NO]

To,
The Grievance Redressal Officer,
[DEPARTMENT_OR_AUTHORITY_NAME]

Dear Sir/Madam,

I submitted an application / service request for [SERVICE_NAME] on [SUBMISSION_DATE] vide Reference/Docket No. [DOCKET_NO].

Although the published Citizen Charter timeline is [EXPECTED_DAYS] days, the request has remained pending without written status updates.

I respectfully request an urgent review of my file, completion of the pending action, and a written status update at the earliest. Copies of the original acknowledgment receipt are attached.

Respectfully,
[YOUR_NAME]
Address: [YOUR_ADDRESS]
Phone: [YOUR_PHONE]
Date: [TODAY_DATE]`,
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    topic: 'Complaint Process',
    question: 'Do I need a lawyer to file a basic consumer complaint?',
    answer:
      'No. Consumer helplines, sector ombudsmen, and consumer commissions are designed so everyday citizens can prepare and file genuine complaints themselves with clear facts and receipts.',
  },
  {
    id: 'faq-2',
    topic: 'Complaint Process',
    question: 'What is the very first step if I have never filed a complaint before?',
    answer:
      'First preserve all evidence (bill, screenshots, payment ID). Next, send a short written notice to the seller or service provider giving them 7-14 days to resolve it-unless it is financial fraud, where you should call your bank and 1930 immediately.',
  },
  {
    id: 'faq-3',
    topic: 'Complaint Process',
    question: 'What if I lost my paper bill or paid via UPI?',
    answer:
      'You can still prove payment using your bank statement, UPI transaction ID/UTR screenshot, SMS alert, or order confirmation email showing the date, amount, and merchant.',
  },
  {
    id: 'faq-4',
    topic: 'Complaint Process',
    question: 'How long do I have to file a formal consumer complaint?',
    answer:
      'Under common consumer protection laws (such as India\'s Consumer Protection Act, 2019), formal consumer claims generally have a 2-year limitation period from when the problem arose. Bank chargebacks and return windows are much shorter (days to weeks), so act quickly.',
  },
  {
    id: 'faq-5',
    topic: 'Consumer Rights',
    question: 'Can a shop force me to accept store credit for a defective product?',
    answer:
      'If a delivered item is defective, damaged, expired, or misrepresented, you generally have the right to seek repair, replacement, or refund to your original payment method rather than being forced into store credit.',
  },
  {
    id: 'faq-6',
    topic: 'Using Claimora',
    question: 'Are my saved drafts and account data sent to any external server?',
    answer:
      'No. Claimora runs offline-first on your device and stores your account profile, saved legal guides, complaint drafts, and learning history locally on your device.',
  },
  {
    id: 'faq-7',
    topic: 'Complaint Process',
    question: 'Where do I escalate if a bank ignores my failed UPI or card dispute?',
    answer:
      'Wait up to 30 days after your written complaint to the bank (or if they reject it unfairly), then file a free complaint with the RBI Integrated Ombudsman (14448 / cms.rbi.org.in).',
  },
  {
    id: 'faq-8',
    topic: 'Using Claimora',
    question: 'How do I use the sample Legal Document templates in Claimora?',
    answer:
      'Open the Legal Documents section, choose a matching letter template, replace the bracketed placeholders like [YOUR_NAME] and [ORDER_ID], and tap Copy or Save .txt to send it by email or portal.',
  },
  {
    id: 'faq-9',
    topic: 'Legal Basics',
    question: 'What is legal awareness, and why does it matter?',
    answer:
      'Legal awareness means knowing your basic rights, duties, and where to seek help before a problem becomes costly. It helps you read bills and contracts carefully, keep proof, and use official complaint channels safely.',
  },
  {
    id: 'faq-10',
    topic: 'Legal Basics',
    question: 'Who counts as a consumer under consumer protection law?',
    answer:
      'A consumer is someone who buys goods or hires services for personal, family, or household use, not for resale or business. Online shopping, banking, insurance, travel, and healthcare services are usually covered.',
  },
  {
    id: 'faq-11',
    topic: 'Consumer Rights',
    question: 'What does MRP mean, and can a shop charge more than it?',
    answer:
      'MRP stands for Maximum Retail Price, the highest price a packaged product may be sold for in India. A seller generally cannot charge above the printed MRP, and you can ask for a receipt showing the correct price.',
  },
  {
    id: 'faq-12',
    topic: 'Legal Basics',
    question: 'What is a legal notice, and do I have to send one?',
    answer:
      'A legal notice is a short written message stating the facts, what went wrong, and what you want done within a deadline, usually 7-15 days. It is not always required, but it creates a written record and often resolves disputes without a formal filing.',
  },
  {
    id: 'faq-13',
    topic: 'Legal Basics',
    question: 'What is a limitation period?',
    answer:
      'A limitation period is the time limit within which you must file a formal claim or case. For many consumer complaints in India it is 2 years from when the issue arose, while bank disputes and return windows are much shorter, so act early.',
  },
  {
    id: 'faq-14',
    topic: 'Legal Basics',
    question: 'What is an ombudsman?',
    answer:
      'An ombudsman is an independent official body that resolves complaints against a specific sector, such as banks, insurance, or telecom, usually without a lawyer or court fee. You normally complain to the company first and wait for its reply before approaching the ombudsman.',
  },
  {
    id: 'faq-15',
    topic: 'Legal Basics',
    question: 'What is the difference between a civil complaint and a criminal case?',
    answer:
      'A civil complaint seeks a remedy like refund, replacement, or compensation, usually through a consumer forum or civil court. A criminal case addresses an offence such as cheating or cyber fraud and is handled by the police or a criminal court.',
  },
  {
    id: 'faq-16',
    topic: 'Legal Basics',
    question: 'When should I report online fraud to the police?',
    answer:
      'Report online fraud immediately to your bank to block the payment, then file a cybercrime report at cybercrime.gov.in or call 1930, and visit the police if needed. Keep the transaction ID, screenshots, chat records, and SMS alerts as evidence.',
  },
  {
    id: 'faq-17',
    topic: 'Consumer Rights',
    question: 'Are online purchases and digital services protected?',
    answer:
      'Yes. Online shopping, food delivery, ticketing, banking, and digital subscriptions generally carry the same consumer protections as offline purchases. Save the order confirmation, listing screenshots, payment receipt, and support chat.',
  },
  {
    id: 'faq-18',
    topic: 'Consumer Rights',
    question: 'What should I check before signing an agreement or accepting terms?',
    answer:
      'Read the price, delivery timeline, cancellation and refund rules, warranty terms, and any automatic renewal clause. Ask for a written copy, and never share your PIN, CVV, or OTP with anyone, even someone claiming to be support.',
  },
];

export const EDUCATIONAL_ARTICLES = [
  {
    id: 'article-legal-basics',
    category: 'Legal Basics',
    title: 'What Is Law, and Why Does It Matter in Daily Life?',
    readingMinutes: 3,
    summary:
      'Law is the set of rules that protects people, settles disagreements, and sets fair expectations in everyday life.',
    inSimpleWords:
      'You meet the law whenever you buy something, sign a lease, use a bank, travel, or work. Knowing the basics helps you spot problems early and ask for the right help.',
    sections: [
      {
        heading: 'Law protects rights and sets duties',
        body: 'Rights are what you are entitled to, such as safe goods, fair treatment, or a written receipt. Duties are what you must do, such as paying for what you buy, respecting others, and not spreading false information.',
      },
      {
        heading: 'Not every problem needs a court',
        body: 'Many disputes are solved first by talking to the seller or service provider, then by a helpline, regulator, or ombudsman. Formal forums and courts are usually the later step when simpler options fail.',
      },
      {
        heading: 'Keep simple, truthful records',
        body: 'Write down dates, amounts, names, and what was promised. A clear record makes a complaint easier to understand, whether you use a website form, an email, or a paper letter.',
      },
    ],
    keyTakeaways: [
      'Law covers everyday buying, banking, work, and online activity.',
      'Know both your rights and your responsibilities.',
      'Clear dates, amounts, and receipts strengthen any genuine complaint.',
    ],
  },
  {
    id: 'article-consumer-rights',
    category: 'Consumer Rights',
    title: 'Your Basic Rights When You Buy Goods or Services',
    readingMinutes: 4,
    summary:
      'A simple guide to what you can expect when a product is defective, a service is poor, or a price is misleading.',
    inSimpleWords:
      'When you buy for personal or family use, you generally have the right to know the true price and quality, to get a receipt, and to seek a fair remedy if things go wrong.',
    sections: [
      {
        heading: 'Right to information and honest pricing',
        body: 'Ask for the price, MRP, warranty terms, and a bill before or at the time of payment. Hidden charges, fake discounts, or a price above the printed MRP can be questioned.',
      },
      {
        heading: 'Right to safety and fair remedy',
        body: 'Defective, damaged, expired, or misrepresented goods and deficient services usually call for repair, replacement, or refund to your original payment method rather than forced store credit.',
      },
      {
        heading: 'Right to be heard',
        body: 'Start with a short written complaint to the business. If it is unresolved, consumer helplines and consumer commissions offer paths to escalate without needing a lawyer for basic cases.',
      },
    ],
    keyTakeaways: [
      'Always ask for a bill or receipt showing price, date, and seller.',
      'Defective goods generally mean repair, replacement, or refund.',
      'Send a written notice before escalating to a helpline or commission.',
    ],
  },
  {
    id: 'article-documents-and-proof',
    category: 'Complaint Basics',
    title: 'Why Receipts, Screenshots, and Written Notices Matter',
    readingMinutes: 3,
    summary:
      'Evidence turns a frustrating experience into a clear complaint that an official body can actually review.',
    inSimpleWords:
      'A good complaint answers four questions: what happened, when, how much was involved, and what you want done. Documents make those answers easy to verify.',
    sections: [
      {
        heading: 'Save proof at the time of purchase',
        body: 'Keep the bill, order confirmation, warranty card, product listing screenshot, and payment record. For UPI or card payments, the transaction ID, SMS alert, and bank statement work even if a paper bill is lost.',
      },
      {
        heading: 'Record what went wrong',
        body: 'Take dated photos of damage, save chat or email support replies, and note the name of the person or department you spoke with. Avoid editing screenshots so they stay credible.',
      },
      {
        heading: 'Put your request in writing',
        body: 'A short written notice with the facts and a reasonable deadline, usually 7-14 days, shows you gave the business a chance to fix the issue and creates a timeline for later escalation.',
      },
    ],
    keyTakeaways: [
      'Bills, UPI IDs, SMS alerts, and order emails all count as proof.',
      'Keep dated photos and unedited screenshots of the problem.',
      'A polite written notice creates a clear record and deadline.',
    ],
  },
  {
    id: 'article-where-to-complain',
    category: 'Complaint Basics',
    title: 'Where to Go: Helplines, Ombudsmen, Forums, and Courts',
    readingMinutes: 4,
    summary:
      'Understand the usual order of escalation so you choose a safe, official channel instead of guessing.',
    inSimpleWords:
      'Most complaints follow a ladder: first the business, then a sector regulator or ombudsman, then a consumer forum or court for bigger unresolved disputes.',
    sections: [
      {
        heading: 'Step 1: Contact the seller or provider',
        body: 'Use the official support email, app, or helpline and keep a copy of your message. For banking fraud or cyber fraud, skip waiting and contact your bank and the national fraud/cybercrime helpline immediately.',
      },
      {
        heading: 'Step 2: Use a regulator or ombudsman',
        body: 'Sector ombudsmen handle complaints about banks, insurance, and telecom, often free and without a lawyer. They usually ask that you complain to the company first and wait for its response or deadline.',
      },
      {
        heading: 'Step 3: Formal consumer forum or court',
        body: 'Consumer commissions handle unresolved goods and service disputes under consumer protection law, subject to limitation periods and jurisdiction. Criminal matters such as cheating or cyber fraud go to the police or a criminal court.',
      },
    ],
    keyTakeaways: [
      'Start with the business, but report fraud to your bank immediately.',
      'Ombudsmen resolve sector complaints without a court fee.',
      'Check time limits and use verified official portals before filing.',
    ],
  },
  {
    id: 'article-agreements-and-warranties',
    category: 'Everyday Law',
    title: 'Reading Agreements, Warranties, and Terms Before You Agree',
    readingMinutes: 3,
    summary:
      'A few minutes of checking fine print can prevent surprise fees, auto-renewals, and lost refund rights.',
    inSimpleWords:
      'Terms and warranty cards are promises about price, delivery, repairs, and cancellation. Read the key lines before paying or tapping "I agree".',
    sections: [
      {
        heading: 'Check the important clauses',
        body: 'Look at the total price, delivery date, cancellation and refund rules, warranty period and exclusions, liability limits, and any automatic renewal or lock-in period.',
      },
      {
        heading: 'Ask for written confirmation',
        body: 'If a salesperson promises something extra, request it in the bill, email, or written chat. Verbal promises are much harder to prove later than written ones.',
      },
      {
        heading: 'Protect your account details',
        body: 'Never share your PIN, CVV, or OTP with anyone, including a person claiming to be bank or delivery support. Genuine support does not need those codes to help you.',
      },
    ],
    keyTakeaways: [
      'Check price, refund rules, warranty, and auto-renewal terms.',
      'Get special promises confirmed in writing.',
      'Keep your PIN, CVV, and OTP private at all times.',
    ],
  },
  {
    id: 'article-digital-safety',
    category: 'Everyday Law',
    title: 'Staying Safe Online: Fraud, OTPs, and Your Data',
    readingMinutes: 3,
    summary:
      'Simple habits that reduce the risk of online payment fraud, fake support calls, and misuse of personal data.',
    inSimpleWords:
      'Online fraud often works by creating urgency, asking for a secret code, or sending a link that looks real. Slowing down and verifying through official channels protects you.',
    sections: [
      {
        heading: 'Spot common warning signs',
        body: 'Be careful with unsolicited calls, messages offering refunds or prizes, requests to install remote-control apps, and links sent by unknown contacts. Fake websites may copy a real brand name or logo.',
      },
      {
        heading: 'Act fast if money is debited',
        body: 'Contact your bank right away to block the transaction or card, note the transaction ID and time, and report cyber fraud through the official national cybercrime portal or helpline. Then file a police report if required.',
      },
      {
        heading: 'Limit what you share',
        body: 'Share only the personal details a service truly needs, use strong unique passwords, review app permissions, and keep screenshots of important notices and consent records.',
      },
    ],
    keyTakeaways: [
      'Never share OTP, PIN, or CVV, and do not install remote-control apps on request.',
      'Report suspicious debits to your bank and the official cybercrime channel immediately.',
      'Save transaction IDs, screenshots, and messages as evidence.',
    ],
  },
];

export const APP_HELP_GUIDE = [
  {
    id: 'help-nav-home',
    title: 'Home & Dashboard',
    description:
      'Start from Home to jump directly into Legal Awareness, My Rights, Complaint Preparation, or Legal Guidance, and monitor your saved drafts and learning progress.',
  },
  {
    id: 'help-nav-search',
    title: 'Quick Search Bar',
    description:
      'Use the top search bar from any screen to search across rights, categories, legal definitions, document templates, FAQs, and official helplines.',
  },
  {
    id: 'help-nav-form',
    title: 'Complaint Form & Checklist',
    description:
      'Open Guidance & Prep -> Complaint Form to fill in your Name, Category, Subject, and Description, save drafts locally, and export a clean .txt summary.',
  },
  {
    id: 'help-nav-docs',
    title: 'Legal Document Templates',
    description:
      'Visit Legal Documents to copy or download ready-to-use complaint letters for defective goods, cyber fraud disputes, overcharging, workplace dues, or civic delays.',
  },
  {
    id: 'help-nav-saved',
    title: 'Saved Items, History & Notifications',
    description:
      'Bookmark any right, law, or term with the Save button. Review saved drafts and learning logs in History & Saved, and check the bell icon for draft and app notifications.',
  },
];

export const APP_UPDATE_NOTIFICATIONS = [
  {
    id: 'notif-update-articles',
    title: 'New: Legal Awareness Articles',
    message:
      'Six short, plain-language articles now explain everyday laws, consumer rights, proof, escalation, agreements, and online safety.',
    type: 'App Update',
    view: 'articles',
    targetId: 'article-legal-basics',
    read: false,
    timestamp: '2026-12-30T01:30:00.000Z',
  },
  {
    id: 'notif-update-faq',
    title: 'New: Legal Awareness FAQs',
    message:
      'FAQs now include 18 simple answers grouped into Legal Basics, Consumer Rights, Complaint Process, and Using Claimora, with topic filters and search.',
    type: 'App Update',
    view: 'faq',
    targetId: 'faq-9',
    read: false,
    timestamp: '2026-12-30T01:45:00.000Z',
  },
  {
    id: 'notif-update-saved-drafts',
    title: 'Saved Drafts Are Easier to Review',
    message:
      'Search your saved drafts, sort by date, expand the full record, and copy it as .txt from the Saved Drafts tab.',
    type: 'App Update',
    view: 'saved',
    targetId: null,
    read: false,
    timestamp: '2026-12-30T01:50:00.000Z',
  },
  {
    id: 'notif-update-doc-checklist',
    title: 'Commonly Required Documents Checklist',
    message:
      'Prepare complaint evidence with 24 commonly required documents in 8 groups, Core/Case-specific tags, progress tracking, and offline checkboxes.',
    type: 'App Update',
    view: 'guidance',
    targetId: 'prep',
    read: false,
    timestamp: '2026-12-29T18:15:00.000Z',
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-welcome-update',
    title: 'Welcome to Claimora Legal Awareness',
    message:
      'Explore citizen & consumer rights, sample complaint letters, FAQs, and offline complaint draft tools.',
    type: 'App Update',
    read: false,
    timestamp: '2026-12-21T09:00:00.000Z',
  },
  {
    id: 'notif-evidence-tip',
    title: 'Tip: Save Receipts & Screenshots Early',
    message:
      'Always capture timestamps, invoices, and ticket numbers before escalating any dispute.',
    type: 'Legal Reminder',
    read: false,
    timestamp: '2026-12-21T09:05:00.000Z',
  },
];

export const COMPLAINT_ROUTES = [
  {
    id: 'route-consumer',
    label: 'Consumer Dispute',
    title: 'Consumer Dispute (Products & Services)',
    badge: 'Consumer Route',
    urgency: 'Start notice today; file within 2 years',
    summary:
      'Use this route for defective goods, poor services, overcharging above MRP, or misleading advertisements. Start with a written notice to the seller, try the free National Consumer Helpline for pre-litigation settlement, and file a formal case before a Consumer Commission on e-Jagriti if still unresolved.',
    legalBasis:
      'Consumer Protection Act, 2019 (ss.2(7), 34, 47, 58, 69); Jurisdiction Rules, 2021 (G.S.R. 912(E))',
    categoryId: 'cat-consumer',
    ladder: [
      {
        level: 'Level 1',
        name: 'Seller / Service Provider Grievance Officer',
        detail:
          'Send a written complaint to official support or the Grievance Officer with order ID, invoice proof, defect details, and a specific refund, replacement, or repair demand.',
        waitRule:
          'Give a clear 7 to 14 day written deadline; act sooner if a return or warranty window is about to close.',
      },
      {
        level: 'Level 2',
        name: 'National Consumer Helpline (NCH)',
        detail:
          'Register on consumerhelpline.gov.in, call 1915 or 1800-11-4000, or WhatsApp 8800001915. NCH connects with participating companies for pre-litigation resolution and issues a docket number — it is not a court judgment.',
        waitRule:
          'Escalate after your seller notice deadline passes or if you receive an unsatisfactory rejection.',
      },
      {
        level: 'Level 3',
        name: 'Consumer Commission via e-Jagriti or In Person',
        detail:
          'File a formal complaint on https://e-jagriti.gov.in or at the Commission counter. Pecuniary slabs follow consideration paid: District up to ₹50 lakh, State above ₹50 lakh to ₹2 crore, National above ₹2 crore.',
        waitRule:
          'File within 2 years from the date the cause of action arises (Section 69); notarized affidavit is mandatory.',
      },
    ],
    timeLimit:
      'Section 69 limitation is 2 years from cause of action (delay condonable for sufficient cause). Consideration up to ₹5,00,000 attracts Nil fee; higher fee slabs depend on consideration and commission level — verify on e-Jagriti.',
    keyDocuments: [
      'Tax invoice, order receipt, or payment proof showing consideration paid',
      'Dated photos/videos of defect or listing/ad screenshots',
      'Written notice and prior support emails/chats with ticket IDs',
      'Signed complaint memo and notarized verification affidavit for Commission filing',
    ],
    channels: [
      {
        name: 'National Consumer Helpline (NCH)',
        detail:
          'Free pre-litigation grievance registration and advice — call 1915 or 1800-11-4000, or WhatsApp 8800001915.',
        website: 'https://consumerhelpline.gov.in',
      },
      {
        name: 'e-Jagriti (Consumer Commission E-Filing)',
        detail:
          'Official online filing portal for District, State, and National Consumer Commissions (launched 1 Jan 2025).',
        website: 'https://e-jagriti.gov.in',
      },
    ],
  },
  {
    id: 'route-cyber-fraud',
    label: 'Cyber Fraud / Police',
    title: 'Online Fraud, Cybercrime or Police Complaint',
    badge: 'Urgent Criminal / Fraud Route',
    urgency: 'Report immediately — call 1930 within minutes',
    summary:
      'Use this route for UPI/bank phishing, OTP fraud, fake customer-care scams, impersonation, or threats. This is a criminal complaint route, not a consumer refund request — never spend days waiting for customer care before reporting fraud.',
    legalBasis:
      'Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) s.173 (FIR, Zero FIR, free copy); Information Technology Act, 2000 as applicable',
    categoryId: 'cat-cybercrime',
    ladder: [
      {
        level: 'Immediate Step',
        name: 'Bank Freeze + Cyber Crime Helpline 1930',
        detail:
          'Call your bank or card issuer fraud number and 1930 right away to try to freeze the money trail, and report online at cybercrime.gov.in. Note UTR IDs, transaction time, receiver account/UPI ID, phone numbers, and URLs.',
        waitRule:
          'Do this immediately — within minutes or hours. Never wait 7 to 14 days to report financial cyber fraud.',
      },
      {
        level: 'Level 2',
        name: 'Police Station FIR (BNSS Section 173)',
        detail:
          'For a cognizable offence, police must record an FIR whether given orally or electronically. Zero FIR can be lodged at any police station regardless of where the offence happened, and you get a free signed copy immediately (s.173(2)).',
        waitRule:
          'Report promptly so CCTV footage, cell-tower logs, and platform records are not overwritten.',
      },
      {
        level: 'Level 3',
        name: 'Superintendent of Police / Magistrate or 112',
        detail:
          'If police refuse to register a cognizable offence, send a written complaint to the Superintendent of Police or approach the Magistrate. Non-cognizable matters are referred to the Magistrate. For physical danger call 112.',
        waitRule:
          'Escalate without delay if a cognizable offence is refused at the police station.',
      },
    ],
    timeLimit:
      'No cooling-off waiting period applies to reporting fraud or crime. Golden-hour bank/1930 reporting greatly improves the chance of freezing funds before layers of withdrawal.',
    keyDocuments: [
      'UTR / transaction reference IDs, date-time, and amount for every transfer',
      'Receiver bank account number, UPI ID, mobile number, or wallet details',
      'Screenshots of scam messages, phishing links, caller IDs, and profile pages',
      'Bank statement highlighting the disputed debit entries',
    ],
    channels: [
      {
        name: 'National Cyber Crime Reporting Portal',
        detail:
          'Official 24x7 portal to report cybercrime and financial cyber fraud alongside calling 1930.',
        website: 'https://cybercrime.gov.in',
      },
    ],
  },
  {
    id: 'route-ombudsman',
    label: 'Bank / Insurance',
    title: 'Banking, Insurance or Telecom Service Dispute',
    badge: 'Regulator Route',
    urgency: 'Complain to bank first; strict Ombudsman window',
    summary:
      'Use this route for unauthorized bank charges, failed UPI/cards refunds, loan or account errors, insurance claim delays, or telecom billing issues that the provider has not resolved. You must complain to the regulated company first before approaching its sector Ombudsman.',
    legalBasis:
      'RBI Integrated Ombudsman Scheme, 2026 (in force 1 July 2026); IRDAI (Protection of Policyholders Interests) framework; TRAI/DoT telecom grievance framework',
    categoryId: 'cat-consumer',
    ladder: [
      {
        level: 'Level 1',
        name: 'Bank, NBFC, Insurer or Telecom Operator',
        detail:
          'Lodge a written complaint with the bank branch, nodal/grievance officer, insurer grievance cell, or telecom operator and get a complaint/reference number. Include account or policy number, disputed date, amount, and remedy sought.',
        waitRule:
          'Wait up to 30 days (or a higher RBI/NPCI/card-network timeline if specified) or escalate earlier on written rejection.',
      },
      {
        level: 'Level 2',
        name: 'Sector Ombudsman (RBI CMS, Insurance or Telecom)',
        detail:
          'For banks/NBFCs/payment issues, file free on RBI CMS (https://cms.rbi.org.in) or call 14448 if unsatisfied or no reply within timeline. Insurance complaints go to the Insurance Ombudsman via IRDAI channels; telecom issues go via appellate authority and DoT channels.',
        waitRule:
          'Under RB-IOS, 2026, file within 90 days after the bank reply window expires or date of last bank communication, whichever is later.',
      },
      {
        level: 'Level 3',
        name: 'Court / Consumer Commission / Legal Advice',
        detail:
          'Ombudsman schemes restrict parallel proceedings on the same cause of action in court, arbitration, or consumer forums. Check scheme rules or take legal advice before filing simultaneously elsewhere.',
        waitRule:
          'Follow the specific Ombudsman scheme window for appeal, award acceptance, or review.',
      },
    ],
    timeLimit:
      'RBI Ombudsman (RB-IOS, 2026): prior bank complaint within Limitation Act period; Ombudsman filing within 90 days of reply-window expiry or last bank communication, whichever is later. Complaints are free of cost.',
    keyDocuments: [
      'Copy of written complaint to bank/NBFC with date and reference number',
      'Proof that 30 days passed without reply or copy of unsatisfactory bank reply',
      'Account statement, passbook page, or policy schedule showing disputed entries',
      'Last bank communication showing reply date for the 90-day window calculation',
    ],
    channels: [
      {
        name: 'RBI Complaint Management System (CMS)',
        detail:
          'Official free online portal for banking, NBFC, and digital payment Ombudsman complaints; toll-free helpline 14448.',
        website: 'https://cms.rbi.org.in',
      },
      {
        name: 'Regulated Entity Nodal / Grievance Officer',
        detail:
          'Use the official grievance email and postal address printed on the bank or insurer website and your statement (check spelling carefully).',
      },
    ],
  },
  {
    id: 'route-civic-work',
    label: 'Govt / Workplace',
    title: 'Government Service, Civic or Workplace Complaint',
    badge: 'Civic / Employment Route',
    urgency: 'PoSH: 3 months (+3); Civic: check charter',
    summary:
      'Use this route for municipal/civic failures, pending government service applications, unpaid wages, or workplace sexual harassment. Pick the channel that matches the legal power of the office: CPGRAMS for government service delivery, Labour Commissioner for wages, or Internal/Local Committee under PoSH.',
    legalBasis:
      'CPGRAMS service-delivery framework (pgportal.gov.in); Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (ss.6, 9–11); labour laws for wage claims',
    categoryId: 'cat-public',
    ladder: [
      {
        level: 'Level 1',
        name: 'Concerned Department, Municipal Office or HR',
        detail:
          'Submit a dated written application to the municipal ward office, department head, service centre, or employer with application numbers, dates, and requested action. Keep a stamped acknowledgement on your copy.',
        waitRule:
          'Give the office its published citizen charter timeline or a reasonable stated period such as 15 to 30 days.',
      },
      {
        level: 'Level 2',
        name: 'CPGRAMS Portal or Labour Commissioner',
        detail:
          'For Central/State government service-delivery grievances, lodge online on CPGRAMS (https://pgportal.gov.in). It issues a unique registration number, allows status tracking, and enables appeal after closure if unsatisfied. For wage/labour disputes, approach the Labour Commissioner.',
        waitRule:
          'Track via CPGRAMS View Status using your registration ID; use the appeal option after closure if dissatisfied.',
      },
      {
        level: 'Level 3',
        name: 'Internal or Local Committee (PoSH Act, 2013)',
        detail:
          'An aggrieved woman files a written complaint to the Internal Committee, or Local Committee where no IC is constituted (fewer than 10 workers) or complaint is against the employer. Committee must help write it if needed; conciliation only at her request, with no monetary settlement.',
        waitRule:
          'Within 3 months of the incident (or last incident), extendable by up to 3 more months for recorded reasons; inquiry within 90 days (ss.9, 10, 11).',
      },
    ],
    timeLimit:
      'PoSH Act 2013 s.9: 3 months from incident or last incident, extendable by up to 3 more months by the Committee for recorded reasons. Wage limitation depends on applicable labour law — approach Labour Department early.',
    keyDocuments: [
      'Application copies with stamped acknowledgement, reference, or registration numbers',
      'Dated photos, location details, or official notices showing the service failure',
      'Salary slips, attendance records, or employment proof for workplace/wage issues',
      'Chronological written record of incidents, dates, witnesses, and emails',
    ],
    channels: [
      {
        name: 'CPGRAMS (Centralized Public Grievance Redress and Monitoring System)',
        detail:
          'Official 24x7 portal for Central Ministries/Departments and State government service-delivery grievances; also accessible via Common Service Centres and UMANG.',
        website: 'https://pgportal.gov.in',
      },
    ],
  },
];

export const COMPLAINT_PREPARATION_GUIDE = [
  {
    id: 'guide-step-1',
    number: 1,
    title: 'Check Urgency, Safety & Deadlines',
    duration: 'First 15 minutes',
    inSimpleWords:
      'Before writing anything, check whether money, safety, or a legal deadline is at risk right now. Fraud victims must act in minutes, while ordinary consumer disputes allow a short written notice to the seller.',
    actions: [
      'For UPI, card, or online banking fraud, call your bank fraud helpline and Cyber Crime Helpline 1930 immediately and report at cybercrime.gov.in.',
      'For physical danger, threats, or a crime in progress, call emergency number 112 or go straight to the nearest police station.',
      'Note return windows, warranty expiry, and policy or subscription cancellation deadlines so customer-care chats do not make them expire.',
      'Note statutory outer limits: Consumer Commission claims carry a 2-year limitation from cause of action (Section 69), and RBI Ombudsman complaints have a 90-day window under RB-IOS, 2026 after the bank reply period.',
    ],
    avoidMistake:
      'Do not spend three weeks arguing on customer-care chat after a UPI scam — delayed reporting makes freezing stolen money much harder.',
    output:
      'A clear choice of urgent vs. standard route and the key dates you must beat.',
    legalNote:
      'Consumer Protection Act, 2019 s.69 (2-year limitation; delay condonable for sufficient cause); RBI Integrated Ombudsman Scheme, 2026 (30-day prior bank complaint and 90-day filing rule); BNSS s.173 for FIRs.',
  },
  {
    id: 'guide-step-2',
    number: 2,
    title: 'Identify the Opposite Party & Correct Forum',
    duration: 'Day 0–1',
    inSimpleWords:
      'Name the exact legal entity or office responsible, and choose a forum that has authority over it. Filing against a vague brand nickname or in the wrong commission can get your complaint returned.',
    actions: [
      'Copy the registered business name and address from the tax invoice, GSTIN line, website Terms page, or policy schedule — not just the app icon or shop signboard.',
      'Note marketplace seller and platform details separately: on an online marketplace you may need both the platform entity and the third-party seller named on the invoice.',
      'Check territorial jurisdiction: a Consumer Commission can hear a case where you reside or personally work for gain, where the cause of action arises, or where the opposite party carries on business (Section 34(2)).',
      'Check pecuniary jurisdiction by consideration paid (price paid for goods/services), not claim amount: District up to ₹50 lakh, State above ₹50 lakh to ₹2 crore, National above ₹2 crore.',
      'For non-consumer matters, match power to body: police for crimes, RBI/IRDAI Ombudsman for regulated finance, CPGRAMS for government service delivery, Internal Committee for workplace sexual harassment.',
    ],
    avoidMistake:
      'Do not inflate your compensation demand on a small purchase hoping to jump to a higher commission — pecuniary slabs follow consideration paid, not claimed damages.',
    output:
      'Correct legal name and address of the opposite party plus the right forum level and location.',
    legalNote:
      'Consumer Protection Act, 2019 s.34(2) (territorial jurisdiction) and G.S.R. 912(E) dated 30 December 2021 (consideration-based slabs of ₹50 lakh and ₹2 crore).',
  },
  {
    id: 'guide-step-3',
    number: 3,
    title: 'Gather Evidence & Build a Clean Timeline',
    duration: 'Day 1 (1–2 hours)',
    inSimpleWords:
      'Collect documents that prove four things: what was promised, what you paid, what went wrong, and how the seller responded. Arrange them in date order and number each file as an annexure.',
    actions: [
      'Save proof of payment and purchase: tax invoice, order confirmation email, booking receipt, UPI UTR ID, or bank statement entry (mask full card numbers and never include CVV).',
      'Capture dated screenshots or photos of product listings, MRP stickers, advertisements, defective items from multiple angles, and packaging labels before listings change.',
      'Export or screenshot prior emails, WhatsApp/SMS chats, call logs, and support ticket numbers showing you complained earlier and what reply you received.',
      'Make a one-page timeline table with three columns: Date, What happened, and Proof file name — stick to facts you can point to in a document.',
      'Rename files clearly (for example Annexure-1-Invoice.pdf, Annexure-2-Photos.pdf, Annexure-3-Chats.pdf) and prepare one index list matching those numbers.',
    ],
    avoidMistake:
      'Do not paste raw, unlabelled screenshots out of order — officials should not have to guess which screenshot proves which date or promise.',
    output:
      'A dated timeline sheet plus numbered, readable Annexure files and a matching index.',
    legalNote:
      'Electronic records such as screenshots, emails, and chats must be proved with authenticity under the Bharatiya Sakshya Adhiniyam, 2023 — keep original devices and unedited original files intact.',
  },
  {
    id: 'guide-step-4',
    number: 4,
    title: 'Write the Complaint Using 8 Clear Parts',
    duration: 'Day 1–2 (45–60 minutes)',
    inSimpleWords:
      'Write a short, factual letter that a stranger can understand in two minutes. State who you are, who did what on which date, what you already tried, and the exact remedy you want.',
    actions: [
      'Start with To address, date, your full contact details, and the opposite party registered name and address.',
      'Write a one-line Subject stating the problem and remedy, with order ID or policy number (for example: Refund of ₹18,500 not received for Order #10452).',
      'Explain facts in 4 to 6 short numbered paragraphs in strict date order — quote exact amounts, dates, and ticket IDs, and refer to Annexure numbers in brackets.',
      'List prior resolution attempts with dates and ticket IDs so the reader sees you gave the business a fair chance to fix the issue.',
      'Close with itemized relief sought, a reasonable response deadline (such as 15 days), list of Annexures, truth declaration, place, date, and your signature.',
    ],
    avoidMistake:
      'Avoid insults, threats, sarcasm, or exaggerated damage figures — rude or inflated complaints are harder to mediate and can hurt your credibility.',
    output:
      'A signed, 1 to 3 page complaint draft with 8 clear sections and matching annexure references.',
    legalNote:
      'For formal Consumer Commission filings, a signed notarized affidavit verifying the complaint is mandatory (per official e-Jagriti FAQ); use the prescribed format of the concerned Commission.',
  },
  {
    id: 'guide-step-5',
    number: 5,
    title: 'Review, Format & Protect Sensitive Details',
    duration: 'Before submitting (15–20 minutes)',
    inSimpleWords:
      'Do a quick pre-flight review before you click submit or post your envelope. Check names, dates, attachments, file format, signatures, and whether every claim has a document behind it.',
    actions: [
      'Match every opposite party name, address, order number, date, and rupee figure in the letter against the original invoice or statement.',
      'Number pages and label PDF filenames clearly so each Annexure cited in the text can be found in seconds.',
      'Convert photos and scans into readable PDFs where the portal asks for PDFs, keep file sizes within portal limits, and check that text is sharp and uncut.',
      'Follow the signature upload and notarized affidavit instructions shown on the e-Jagriti filing screen and official FAQ for your commission; sign physical copies in ink.',
      'Keep one complete signed copy with annexures saved to your phone or cloud drive and a second backup for your own records.',
    ],
    avoidMistake:
      'Never include your full card number, CVV, UPI PIN, or OTP in a complaint or email — banks and consumer forums never ask for your PIN or OTP.',
    output:
      'A clean, verified packet ready for online upload or physical submission.',
    legalNote:
      'Check prescribed specimen formats and maximum upload sizes on e-Jagriti Help Docs or the concerned Commission; copy and format requirements can vary by commission.',
  },
  {
    id: 'guide-step-6',
    number: 6,
    title: 'Submit on Official Channels & Save Proof',
    duration: 'Submission Day (30–45 minutes)',
    inSimpleWords:
      'Submit only through official government portals, verified company support emails, or registered post. The moment you submit, save your acknowledgement PDF, reference number, and fee payment receipt.',
    actions: [
      'For Consumer Commissions, file online on e-Jagriti (https://e-jagriti.gov.in) with OTP registration and online fee payment, or physically at the Commission counter per local rules.',
      'Verify the filing fee on the official portal: consideration up to ₹5,00,000 attracts Nil fee, and higher slabs depend on consideration value and commission level.',
      'For pre-litigation consumer help, register on consumerhelpline.gov.in or call 1915 or 1800-11-4000 and note the NCH grievance docket number given to you.',
      'For CPGRAMS or RBI CMS, save the unique registration number generated at submission and note the SMS or email confirmation date.',
      'For physical postal or hand delivery, use Registered Post or Speed Post with tracking receipt, or get your office copy stamped with date and official seal.',
    ],
    avoidMistake:
      'Never pay a stranger on WhatsApp or Telegram who promises guaranteed fast refunds for an advance fee — official complaint portals never use private agents.',
    output:
      'Official docket, ticket, or FIR number plus downloaded acknowledgement and fee receipt saved in one folder.',
    legalNote:
      'e-Jagriti supports online fee payment through Bharat Kosh, PayGov, or SBI ePay (or offline options per portal), and engaging an advocate is not mandatory.',
  },
  {
    id: 'guide-step-7',
    number: 7,
    title: 'Track Progress, Respond & Close Properly',
    duration: 'Until resolution',
    inSimpleWords:
      'Check your case status and messages regularly, respond to mediator or commission notices before deadlines, and confirm the refund or replacement actually reaches you before marking it closed.',
    actions: [
      'Track status using official tools: e-Jagriti CASE HISTORY/STATUS tab with Reference or Case Number, CPGRAMS View Status with registration ID, NCH docket tracker, or RBI CMS dashboard.',
      'Maintain a simple follow-up diary with date, person or office contacted, mode (call, email, or portal), summary of reply, and next action date.',
      'Check cause lists or SMS/email alerts for hearing dates and mode — State and National Commission hearings run in hybrid mode, while District Commission mode depends on that commission.',
      'Attend mediation or hearings on time with original documents, Annexure index, and a written note of your minimum acceptable settlement terms.',
      'Verify refund credit or replacement delivery before confirming closure; if an order is ignored, seek advice on enforcement, or contact NALSA free legal aid helpline 15100 if eligible.',
    ],
    avoidMistake:
      'Do not click email links from unknown senders claiming your court case is cancelled — verify hearing dates only on official court or commission portals.',
    output:
      'An up-to-date case log, timely responses, and verified receipt of your remedy.',
    legalNote:
      'e-Jagriti provides SMS/email alerts and case tracking by Reference or Case Number (official e-Jagriti FAQ); eligible persons can seek free legal aid via NALSA/DLSA (helpline 15100).',
  },
];

export const COMPLAINT_LETTER_PARTS = [
  {
    number: 1,
    label: 'Addressee & Date',
    whatToWrite:
      'Name the officer or body (Grievance Officer, Consumer Commission, Department) and its address, plus the date of writing.',
    example:
      'To, The Grievance Officer, ElectroMart Pvt. Ltd., Mumbai — Date: 29-12-2026',
  },
  {
    number: 2,
    label: 'Complainant Details',
    whatToWrite:
      'Your full legal name, residential or postal address (supports local jurisdiction), active phone number, and email.',
    example:
      'From: Aarav Sharma, 24 Lake View Road, Pune 411001 | Phone: +91-98XXXXXX21 | Email: aarav@example.com',
  },
  {
    number: 3,
    label: 'Opposite Party Details',
    whatToWrite:
      'Registered legal name, branch or registered office address, official support email, and GSTIN or seller ID if shown on invoice.',
    example:
      'Against: ElectroMart Pvt. Ltd. (GSTIN on invoice), Andheri West, Mumbai 400053 — Seller ID EM-882',
  },
  {
    number: 4,
    label: 'Subject & Reference Number',
    whatToWrite:
      'One or two crisp lines stating the dispute and exact relief, plus the order, invoice, policy, or account number.',
    example:
      'Subject: Refund of ₹45,000 for defective laptop not replaced — Order ID EM-994182 (Invoice INV-5521)',
  },
  {
    number: 5,
    label: 'Chronological Facts',
    whatToWrite:
      'Numbered short paragraphs in strict date order covering purchase, promise, defect or failure, and impact — citing Annexure numbers in brackets.',
    example:
      '1. On 10-12-2026 I bought a laptop for ₹45,000 via UPI (Annexure 1). 2. On 20-12-2026 it stopped powering on despite normal use (Annexure 2).',
  },
  {
    number: 6,
    label: 'Prior Notice & Seller Response',
    whatToWrite:
      'Dates you contacted the seller, support ticket IDs, and what reply, offer, or refusal you received.',
    example:
      'On 22-12-2026 I raised Ticket #SR-88213 by email (Annexure 3); on 28-12-2026 support refused return after inspection (Annexure 4).',
  },
  {
    number: 7,
    label: 'Specific Relief & Reasonable Deadline',
    whatToWrite:
      'Itemized demand — refund, replacement, repair, or fee reversal plus documented extra costs — with a clear response deadline.',
    example:
      'I request a full refund of ₹45,000 plus ₹450 return courier charge (total ₹45,450, Annexure 5) within 15 days of receipt of this complaint.',
  },
  {
    number: 8,
    label: 'Annexure List, Declaration & Signature',
    whatToWrite:
      'Numbered list of attachments matching Annexure labels, truth declaration, place, date, and signature (notarized affidavit for Consumer Commission filing).',
    example:
      'Enclosures: Annexure 1–5 listed above. I declare the facts above are true to my knowledge. Place: Pune | Date: 29-12-2026 | Signature: ______',
  },
];

export const COMPLAINT_LETTER_TEMPLATE = `To,
The Grievance Officer / [Name of Authority or Commission]
[Office / Company Registered Address]

Date: [DD-MM-YYYY]

From (Complainant):
[Full Legal Name]
[Residential / Postal Address]
Phone: [Mobile Number] | Email: [Email Address]

Opposite Party:
[Registered Business / Entity Legal Name]
[Registered Office or Branch Address, City, PIN]

Subject: [Brief statement of problem and exact remedy requested] — [Order / Invoice / Policy / Account No.: ______]

Dear Sir / Madam,

1. Background and transaction: On [date], I purchased / availed [product or service] for ₹[amount] paid via [UPI / card / netbanking / cash] against Order / Invoice No. [number] (Annexure 1).

2. What went wrong: [State the defect, deficiency, overcharge, or false promise in 2–3 factual sentences with exact dates] (Annexure 2).

3. Impact and loss: [State exact financial loss or inconvenience with figures and proof — no exaggeration] (Annexure 3).

4. Prior attempts to resolve: I contacted support on [dates] through [email / app / phone] under Ticket No(s). [ticket IDs]. Your reply on [date] was [summarize response or attach Annexure 4].

Relief / Remedy Requested:
(a) [Primary remedy: full refund of ₹___ / free replacement / free repair / reversal of excess charge];
(b) [Documented out-of-pocket expenses, if any: ₹___ for courier or repair, with proof];
(c) Resolution within [7–15] days of receipt of this complaint.

List of Annexures (attached in this order):
Annexure 1 — Tax invoice / order receipt / payment proof
Annexure 2 — Photos / listing / advertisement screenshots
Annexure 3 — Expense proof (courier, repair, extra charge)
Annexure 4 — Prior emails / chat transcripts / ticket replies
[Add or remove annexures to match your evidence]

I declare that the facts stated above are true and correct to the best of my knowledge and belief.

Place: [City]
Date: [DD-MM-YYYY]
Yours faithfully,
[Full Signature]
[Full Legal Name]

(Note: For filing before a Consumer Commission on e-Jagriti or in person, follow the concerned Commission's prescribed format and attach a signed, notarized affidavit.)`;
