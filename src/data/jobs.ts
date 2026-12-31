// Sample jobs shared by Find Jobs and the job details page (replace with API data)

export type Job = {
  id: number|string;
  title: string;
  company: string;
  postedOn: string; // YYYY-MM-DD
  category: string;
  location: string;
  experience: [min: number, max: number]; // years
  ctc?: [min: number, max: number]; // lakh per year
  type: string;
  mode: string;
  education: string;
  description: string;
  skills: string[];
  applyBy: string; // YYYY-MM-DD
  about: string[]; // paragraphs
  duties: string[];
  needs: string[];
  goodToHave: string[];
};

export type BackendJob = {
  _id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  jobType: string;
  mode: string;
  education: string;
  skills: string[];
  minExperience: number;
  maxExperience: number;
  minCtc?: number;
  maxCtc?: number;
  description: string;
  qualifications?: string;
  responsibilities?: string;
  deadline?: string | null;
  createdAt: string;
};

export const jobs: Job[] = [
  {
    id: 1,
    title: "Relationship Manager, Wealth",
    company: "Wealth management firm",
    postedOn: "2026-12-19",
    category: "Stock broking & wealth",
    location: "Jaipur",
    experience: [2, 4],
    ctc: [4.5, 6.5],
    type: "Full-time",
    mode: "On-site",
    education: "Graduate",
    description:
      "Look after a book of individual investors, review their portfolios each quarter and suggest mutual fund and bond options that match their goals.",
    skills: ["Mutual funds", "NISM V-A", "Client servicing"],
    applyBy: "2027-01-15",
    about: [
      "You will manage a group of existing investors and build relationships with new ones referred by the branch. Most of your time goes into understanding each client's goals and keeping their portfolio in line with them.",
      "The role suits someone who enjoys explaining financial products simply and is comfortable meeting clients in person.",
    ],
    duties: [
      "Review client portfolios every quarter and suggest changes where goals or risk have shifted",
      "Explain mutual fund, bond and fixed income options in plain language",
      "Grow assets under management through referrals and new client meetings",
      "Keep client records, KYC and suitability notes complete and up to date",
    ],
    needs: [
      "Graduate in any discipline",
      "NISM Series V-A (Mutual Fund Distributors) certificate",
      "2 to 4 years in wealth, banking or insurance sales",
    ],
    goodToHave: [
      "CFP or NISM Series X-A",
      "Existing client relationships in Jaipur",
    ],
  },
  {
    id: 2,
    title: "Junior Equity Research Analyst",
    company: "Stockbroking firm",
    postedOn: "2026-12-18",
    category: "Stock broking & wealth",
    location: "Mumbai",
    experience: [0, 2],
    // ctc: [3.6, 5],
    type: "Full-time",
    mode: "Hybrid",
    education: "Postgraduate",
    description:
      "Track listed companies in one sector, build earnings models in Excel and help senior analysts write results notes for clients.",
    skills: ["Financial modelling", "Excel", "Valuation"],
    applyBy: "2027-01-14",
    about: [
      "You will follow a group of listed companies in one sector and help turn their results into clear notes for clients. Senior analysts review your work and guide you as you learn.",
      "The role suits someone who likes working with numbers and can explain what they mean in simple words.",
    ],
    duties: [
      "Track company results, news and announcements in your sector",
      "Build and update earnings models in Excel",
      "Help senior analysts write results notes and sector updates",
      "Keep price, valuation and shareholding data correct",
    ],
    needs: [
      "Postgraduate in finance, commerce or economics",
      "Good working knowledge of Excel",
      "Up to 2 years of experience, freshers can apply",
    ],
    goodToHave: [
      "CFA Level 1 or NISM Series XV (Research Analyst)",
      "A sample company model or report",
    ],
  },
  {
    id: 3,
    title: "Credit Officer, MSME Loans",
    company: "Non-banking finance company",
    postedOn: "2026-12-17",
    category: "Banking & lending",
    location: "Bhilwara",
    experience: [1, 3],
    ctc: [3, 4.2],
    type: "Full-time",
    mode: "On-site",
    education: "Graduate",
    description:
      "Visit small business borrowers, check documents and cash flows, and prepare credit appraisal notes for loans up to ₹25 lakh.",
    skills: ["Credit appraisal", "KYC", "Hindi"],
    applyBy: "2027-01-13",
    about: [
      "You will meet small business owners at their shops and units to understand how they earn and what they can repay. Your notes help the credit team decide on each loan.",
      "The role suits someone who is careful with documents and happy to travel within the district.",
    ],
    duties: [
      "Visit borrowers and check their business, stock and cash flow",
      "Collect and verify KYC, bank statements and income papers",
      "Prepare credit appraisal notes for loans up to ₹25 lakh",
      "Follow up on missing documents and answer questions from the credit team",
    ],
    needs: [
      "Graduate in any discipline",
      "1 to 3 years in lending or credit",
      "Able to speak and read Hindi",
    ],
    goodToHave: [
      "Experience with MSME or shop owner loans",
      "Two-wheeler and driving licence",
    ],
  },
  {
    id: 4,
    title: "Branch Sales Executive",
    company: "Private sector bank",
    postedOn: "2026-12-20",
    category: "Banking & lending",
    location: "Udaipur",
    experience: [0, 1],
    ctc: [2.4, 3.2],
    type: "Full-time",
    mode: "On-site",
    education: "Graduate",
    description:
      "Open savings and current accounts for walk-in and referred customers, and introduce them to the branch's deposit and loan products.",
    skills: ["Sales", "Communication", "CASA"],
    applyBy: "2027-01-16",
    about: [
      "You will welcome customers at the branch, help them choose the right account and guide them through opening it. You will also meet customers referred by others.",
      "The role suits a fresher who enjoys talking to people and wants to start a career in banking.",
    ],
    duties: [
      "Open savings and current accounts for new customers",
      "Explain deposit and loan products in simple words",
      "Call and meet referred customers",
      "Check that account opening forms and KYC papers are complete",
    ],
    needs: [
      "Graduate in any discipline",
      "Up to 1 year of experience, freshers can apply",
      "Clear spoken Hindi and basic English",
    ],
    goodToHave: [
      "Any sales or customer service experience",
      "Knows Udaipur and nearby areas well",
    ],
  },
  {
    id: 5,
    title: "Insurance Advisor, Health & Life",
    company: "General insurance company",
    postedOn: "2026-12-16",
    category: "Insurance",
    location: "Kota",
    experience: [0, 2],
    type: "Full-time",
    mode: "Hybrid",
    education: "12th pass",
    description:
      "Explain health and term plans to families, help them compare cover, and support them through the proposal and renewal process.",
    skills: ["IRDAI licence", "Sales", "Customer handling"],
    applyBy: "2027-01-12",
    about: [
      "You will help families understand health and term insurance and choose cover that fits their needs and budget. You stay in touch with them for renewals and questions.",
      "The role suits someone patient who listens well and explains things honestly.",
    ],
    duties: [
      "Explain health and term plans and what they do not cover",
      "Help customers compare cover and premiums",
      "Fill in proposal forms with customers and collect papers",
      "Remind customers about renewals and help them renew",
    ],
    needs: [
      "12th pass or above",
      "IRDAI licence, or ready to take the exam",
      "Up to 2 years of experience, freshers can apply",
    ],
    goodToHave: [
      "Experience in insurance or field sales",
      "Local contacts in Kota",
    ],
  },
  {
    id: 6,
    title: "Accounts & GST Associate",
    company: "Chartered accountancy firm",
    postedOn: "2026-12-15",
    category: "Accounts & taxation",
    location: "Jaipur",
    experience: [1, 3],
    // ctc: [2.8, 4],
    type: "Full-time",
    mode: "On-site",
    education: "Graduate",
    description:
      "Record daily entries for a set of clients, reconcile bank statements and prepare monthly GST and TDS returns for review.",
    skills: ["Tally", "GST", "Excel"],
    applyBy: "2027-01-11",
    about: [
      "You will look after the books of a set of clients, from daily entries to monthly GST and TDS returns. A senior checks the returns before they are filed.",
      "The role suits someone who is neat with figures and keeps to dates.",
    ],
    duties: [
      "Record sales, purchase and expense entries in Tally",
      "Reconcile bank statements every month",
      "Prepare GST and TDS returns for review",
      "Ask clients for missing bills and papers",
    ],
    needs: [
      "Graduate in commerce or a related subject",
      "1 to 3 years in accounts",
      "Working knowledge of Tally and GST returns",
    ],
    goodToHave: [
      "Experience in a CA firm",
      "CA Inter or a GST course",
    ],
  },
  {
    id: 7,
    title: "Audit Assistant",
    company: "Audit and advisory firm",
    postedOn: "2026-12-14",
    category: "Accounts & taxation",
    location: "Delhi",
    experience: [0, 2],
    ctc: [4, 6],
    type: "Contract",
    mode: "Hybrid",
    education: "CA / CS / CMA",
    description:
      "Check vouchers and ledgers at client offices, test internal controls and help the audit manager put together working papers.",
    skills: ["Statutory audit", "Excel", "Ind AS"],
    applyBy: "2027-01-10",
    about: [
      "You will work with an audit team at client offices, checking records and testing how money and stock are controlled. The audit manager guides your work on each visit.",
      "This is a contract role. It suits someone who wants wide audit experience and can travel within the city.",
    ],
    duties: [
      "Check vouchers, bills and ledgers at client offices",
      "Test internal controls and note any gaps",
      "Prepare working papers for the audit manager",
      "Follow up with clients on open audit points",
    ],
    needs: [
      "CA, CS or CMA, or studying for one of them",
      "Good working knowledge of Excel",
      "Up to 2 years of audit experience",
    ],
    goodToHave: [
      "Knowledge of Ind AS",
      "Articleship with an audit firm",
    ],
  },
  {
    id: 8,
    title: "Business Development Executive, Loans",
    company: "Digital lending company",
    postedOn: "2026-12-13",
    category: "Sales & business development",
    location: "Indore",
    experience: [1, 4],
    ctc: [3.2, 5.5],
    type: "Full-time",
    mode: "On-site",
    education: "Graduate",
    description:
      "Meet shop owners and small firms, explain working capital loans and bring in new loan applications through local partners.",
    skills: ["Field sales", "Lead generation", "Negotiation"],
    applyBy: "2027-01-09",
    about: [
      "You will meet shop owners and small firms, understand why they need money and explain the working capital loans that fit. You will also build a network of local partners.",
      "The role suits someone who likes field work and is comfortable starting a conversation.",
    ],
    duties: [
      "Meet shop owners and small firms every day",
      "Explain loan amounts, charges and repayment clearly",
      "Bring in new loan applications through local partners",
      "Help customers complete their applications",
    ],
    needs: [
      "Graduate in any discipline",
      "1 to 4 years in field sales",
      "Two-wheeler and driving licence",
    ],
    goodToHave: [
      "Experience in loans or financial products",
      "Knows the markets in Indore",
    ],
  },
  {
    id: 9,
    title: "Customer Support Associate, Demat Accounts",
    company: "Online broking platform",
    postedOn: "2026-12-12",
    category: "Customer support",
    location: "Bengaluru",
    experience: [0, 2],
    ctc: [2.8, 3.6],
    type: "Full-time",
    mode: "Remote",
    education: "Graduate",
    description:
      "Answer calls and emails about account opening, fund transfers and statements, and pass technical issues to the right team.",
    skills: ["Communication", "KYC", "Ticketing tools"],
    applyBy: "2027-01-08",
    about: [
      "You will help customers with account opening, fund transfers and statements by phone and email. Harder technical issues go to the right team, and you keep the customer informed.",
      "You will work from home, so you need a quiet place and a steady internet connection.",
    ],
    duties: [
      "Answer customer calls and emails",
      "Guide customers through account opening and KYC",
      "Record each issue in the ticketing tool",
      "Pass technical issues to the right team and follow up",
    ],
    needs: [
      "Graduate in any discipline",
      "Clear spoken and written English and Hindi",
      "Up to 2 years of experience, freshers can apply",
    ],
    goodToHave: [
      "Experience with a ticketing tool",
      "Basic knowledge of demat accounts",
    ],
  },
  {
    id: 10,
    title: "MIS Executive, Loan Operations",
    company: "Housing finance company",
    postedOn: "2026-12-11",
    category: "Data & operations",
    location: "Pune",
    experience: [2, 5],
    ctc: [4, 5.8],
    type: "Full-time",
    mode: "Hybrid",
    education: "Graduate",
    description:
      "Prepare daily disbursement and collection reports, keep loan data clean and explain the numbers to branch managers.",
    skills: ["Excel", "SQL", "Reporting"],
    applyBy: "2027-01-07",
    about: [
      "You will prepare the daily reports that show how many loans were given and collected. Branch managers use your numbers, so they need to be correct and on time.",
      "The role suits someone who enjoys working with data and can explain it simply.",
    ],
    duties: [
      "Prepare daily disbursement and collection reports",
      "Find and correct errors in loan data",
      "Explain the numbers to branch managers",
      "Make regular reports quicker to prepare",
    ],
    needs: [
      "Graduate in any discipline",
      "2 to 5 years in MIS or reporting",
      "Strong Excel and basic SQL",
    ],
    goodToHave: [
      "Experience in a bank or housing finance company",
      "Knows a reporting tool such as Power BI",
    ],
  },
  {
    id: 11,
    title: "Finance Trainer, Banking Courses",
    company: "Financial education company",
    postedOn: "2026-12-10",
    category: "Training & education",
    location: "Jaipur",
    experience: [3, 6],
    ctc: [5, 7.5],
    type: "Part-time",
    mode: "On-site",
    education: "Postgraduate",
    description:
      "Teach banking and capital market basics to graduates, run mock interviews and update course notes when rules change.",
    skills: ["Teaching", "NISM", "Public speaking"],
    applyBy: "2027-01-06",
    about: [
      "You will teach banking and capital market basics to graduates who are preparing for their first job. Classes are small, so you can give each student time.",
      "This is a part-time role. It suits a working or former finance professional who enjoys teaching.",
    ],
    duties: [
      "Teach classes on banking and capital markets",
      "Run mock interviews and give clear feedback",
      "Update course notes when rules change",
      "Track each student's progress",
    ],
    needs: [
      "Postgraduate in finance, commerce or management",
      "3 to 6 years in finance or teaching",
      "Confident speaking to a group",
    ],
    goodToHave: [
      "NISM certificates",
      "Experience of training for bank interviews",
    ],
  },
  {
    id: 12,
    title: "Claims Processing Executive",
    company: "Health insurance company",
    postedOn: "2026-12-09",
    category: "Insurance",
    location: "Ahmedabad",
    experience: [1, 3],
    ctc: [3, 4.4],
    type: "Full-time",
    mode: "On-site",
    education: "Diploma",
    description:
      "Check hospital bills and policy documents, clear cashless requests on time and keep customers informed about their claims.",
    skills: ["Claims", "Documentation", "Customer handling"],
    applyBy: "2027-01-05",
    about: [
      "You will check hospital bills against policy documents and clear cashless requests on time. Customers may be worried, so clear and kind updates matter.",
      "The role suits someone careful who can work through many files in a day.",
    ],
    duties: [
      "Check hospital bills and policy documents",
      "Clear cashless requests within the set time",
      "Tell customers what is happening with their claim",
      "Report claims that look wrong to the senior team",
    ],
    needs: [
      "Diploma or graduate in any subject",
      "1 to 3 years in claims or hospital billing",
      "Good with documents and details",
    ],
    goodToHave: [
      "Experience in health insurance",
      "Knowledge of medical terms",
    ],
  },
  {
    id: 13,
    title: "Accounts Intern",
    company: "Trading and distribution firm",
    postedOn: "2026-12-08",
    category: "Accounts & taxation",
    location: "Ajmer",
    experience: [0, 0],
    ctc: [1.2, 1.8],
    type: "Internship",
    mode: "On-site",
    education: "12th pass",
    description:
      "Help the accounts team with sales and purchase entries, filing of bills and follow-up on pending payments.",
    skills: ["Tally", "Data entry", "Excel"],
    applyBy: "2027-01-04",
    about: [
      "You will help the accounts team with everyday work and learn how a trading business keeps its books. A senior accountant will guide you.",
      "This is an internship. It suits a student or fresher who wants practical experience in accounts.",
    ],
    duties: [
      "Enter sales and purchase bills in Tally",
      "File bills and papers in order",
      "Follow up on pending payments",
      "Help with month-end checks",
    ],
    needs: [
      "12th pass in commerce",
      "Basic knowledge of Excel",
      "No experience needed",
    ],
    goodToHave: [
      "Studying for B.Com or a Tally course",
      "Lives in or near Ajmer",
    ],
  },
  {
    id: 14,
    title: "Senior Credit Manager, Retail Loans",
    company: "Private sector bank",
    postedOn: "2026-12-07",
    category: "Banking & lending",
    location: "Mumbai",
    experience: [6, 10],
    ctc: [11, 15],
    type: "Full-time",
    mode: "On-site",
    education: "CA / CS / CMA",
    description:
      "Approve home and personal loan files within set limits, watch portfolio quality and guide a team of eight credit officers.",
    skills: ["Credit appraisal", "Risk", "Team management"],
    applyBy: "2027-01-03",
    about: [
      "You will approve home and personal loan files within your limits and watch how approved loans perform. You will also guide a team of eight credit officers.",
      "The role suits an experienced credit professional who makes fair, well-reasoned decisions.",
    ],
    duties: [
      "Approve home and personal loan files within set limits",
      "Watch portfolio quality and act early on risk",
      "Guide and train a team of eight credit officers",
      "Work with sales and risk teams on difficult cases",
    ],
    needs: [
      "CA, CS or CMA",
      "6 to 10 years in retail credit",
      "Experience of leading a team",
    ],
    goodToHave: [
      "Experience with home loans in Mumbai",
      "Knowledge of credit scoring models",
    ],
  },
];

/* ---------- Helpers ---------- */

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export const formatPay = ({ ctc }: Job) => {
  if (!ctc) return "";

  const [min, max] = ctc;

  return `₹${min}-${max} LPA`;
};


// export const formatPay = ({ ctc: [min, max] }: Job) => `₹${min}–${max} LPA`;

export const formatExperience = ({ experience: [min, max] }: Job) =>
  max === 0 ? "Fresher" : `${min}–${max} years`;

// "credit officer, audit" finds text with both "credit" and "officer", or with "audit"
export function matchesText(text: string, query: string) {
  const terms = query
    .toLowerCase()
    .split(",")
    .map((term) => term.trim())
    .filter(Boolean);
  const target = text.toLowerCase();
  return (
    terms.length === 0 ||
    terms.some((term) => term.split(/\s+/).every((word) => target.includes(word)))
  );
}
