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
  },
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
    howToPrepare: 'Attach a copy of your written complaint to the bank and proof that 30 days elapsed or the reply was unsatisfactory.',
  },
  {
    id: 'help-ejagriti',
    name: 'e-Jagriti / Consumer Commission E-Filing',
    number: 'Online Filing Portal',
    altNumber: 'District, State & National Commissions',
    website: 'https://ejagriti.gov.in',
    availability: '24x7 Online Case Filing',
    bestFor: 'Formal legal consumer complaints when mediation or helpline escalation does not resolve the claim.',
    howToPrepare: 'Prepare indexed PDFs of complaint memo, affidavit/declaration, bills, and correspondence.',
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
    summary:
      'Every citizen is entitled to equal protection of the law without unfair discrimination.',
    details:
      'Public authorities, courts, and service institutions must treat individuals fairly regardless of background, gender, or economic status.',
    example:
      'A citizen seeking a public certificate or filing a grievance has the same right to acknowledgment and fair process as anyone else.',
    actionTip:
      'Always request a written receipt or acknowledgment number when submitting applications to public offices.',
  },
  {
    id: 'cit-rti',
    title: 'Right to Information & Transparency',
    badge: 'Transparency',
    summary:
      'Right to seek official records, timelines, and status updates from public authorities.',
    details:
      'Transparency laws empower citizens to ask public departments why a service is delayed or how public rules apply to their application.',
    example:
      'If a municipal application or pension file stalls for months, you can file a formal information request for its current status.',
    actionTip:
      'Keep your original application reference number handy before filing an information request.',
  },
  {
    id: 'cit-fair-hearing',
    title: 'Right to Fair Hearing & Legal Aid',
    badge: 'Access to Justice',
    summary:
      'Right to present your side calmly, inspect claims against you, and access free legal aid if eligible.',
    details:
      'Legal Services Authorities provide free legal counseling and representation to eligible citizens so cost does not block access to justice.',
    example:
      'Before a consumer or labor dispute escalates, mediation and legal aid clinics help citizens understand procedures without heavy fees.',
    actionTip:
      'Check District Legal Services Authority (DLSA) or NALSA clinics if you need free procedural guidance.',
  },
  {
    id: 'cit-digital-privacy',
    title: 'Right to Digital Safety & Data Protection',
    badge: 'Digital Citizen',
    summary:
      'Protection against unauthorized financial access, impersonation, and misuse of personal identity documents.',
    details:
      'You have the right to report cyber fraud, unauthorized data sharing, and identity misuse to banking and cybercrime authorities.',
    example:
      'If someone uses your ID or phone number fraudulently, you can lodge a cyber report and demand account blocks.',
    actionTip:
      'Share masked ID copies where permitted and write the purpose and date across photocopied IDs.',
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
    question: 'Do I need a lawyer to file a basic consumer complaint?',
    answer:
      'No. Consumer helplines, sector ombudsmen, and consumer commissions are designed so everyday citizens can prepare and file genuine complaints themselves with clear facts and receipts.',
  },
  {
    id: 'faq-2',
    question: 'What is the very first step if I have never filed a complaint before?',
    answer:
      'First preserve all evidence (bill, screenshots, payment ID). Next, send a short written notice to the seller or service provider giving them 7-14 days to resolve it-unless it is financial fraud, where you should call your bank and 1930 immediately.',
  },
  {
    id: 'faq-3',
    question: 'What if I lost my paper bill or paid via UPI?',
    answer:
      'You can still prove payment using your bank statement, UPI transaction ID/UTR screenshot, SMS alert, or order confirmation email showing the date, amount, and merchant.',
  },
  {
    id: 'faq-4',
    question: 'How long do I have to file a formal consumer complaint?',
    answer:
      'Under common consumer protection laws (such as India\'s Consumer Protection Act, 2019), formal consumer claims generally have a 2-year limitation period from when the problem arose. Bank chargebacks and return windows are much shorter (days to weeks), so act quickly.',
  },
  {
    id: 'faq-5',
    question: 'Can a shop force me to accept store credit for a defective product?',
    answer:
      'If a delivered item is defective, damaged, expired, or misrepresented, you generally have the right to seek repair, replacement, or refund to your original payment method rather than being forced into store credit.',
  },
  {
    id: 'faq-6',
    question: 'Are my saved drafts and account data sent to any external server?',
    answer:
      'No. Claimora runs offline-first on your device and stores your account profile, saved legal guides, complaint drafts, and learning history locally on your device.',
  },
  {
    id: 'faq-7',
    question: 'Where do I escalate if a bank ignores my failed UPI or card dispute?',
    answer:
      'Wait up to 30 days after your written complaint to the bank (or if they reject it unfairly), then file a free complaint with the RBI Integrated Ombudsman (14448 / cms.rbi.org.in).',
  },
  {
    id: 'faq-8',
    question: 'How do I use the sample Legal Document templates in Claimora?',
    answer:
      'Open the Legal Documents section, choose a matching letter template, replace the bracketed placeholders like [YOUR_NAME] and [ORDER_ID], and tap Copy or Save .txt to send it by email or portal.',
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
