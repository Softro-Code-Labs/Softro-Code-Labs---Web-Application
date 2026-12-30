/**
 * The privacy policy and terms, in English. The Sinhala versions are in si/legal.ts.
 * Each block is a heading ("h"), a paragraph ("p") or a list ("l"). {name}, {address}, {email} and {phone} are filled in by the page.
 * The description is what search results show for the page.
 */
export type LegalDoc = { title: string; description: string; blocks: (["h" | "p", string] | ["l", string[]])[] };
export type Legal = { privacy: LegalDoc; terms: LegalDoc };

export const legal: Legal = {
  privacy: {
    title: "Privacy policy",
    description:
      "What {name} collects, why, where and how long we keep it, and how to see, correct or delete your details. No advertising or tracking cookies.",
    blocks: [
      ["p", "This policy explains what {name} collects, how we use it, what you can ask us to do, and how our Softro POS apps handle data."],
      ["h", "Who we are"],
      ["p", "{name} decides how and why the details described here are used. Our address is {address}. For any question about your details, email {email} or call {phone}."],
      ["h", "What we collect"],
      ["p", "When you send an enquiry, we receive your name, your email address or WhatsApp number, and what you tell us about your project. You do not have to give us anything, but we cannot reply without a name and a way to reach you."],
      ["p", "If you become a client, we also keep what the work needs, such as contact details, quotes, contracts, invoices and payments. If you apply for a job, we receive what you send us, such as your CV. Our hosting provider also keeps standard technical logs, such as IP addresses."],
      ["h", "Why we use it"],
      [
        "l",
        [
          "Enquiries: to reply and to discuss your project, because you asked us to",
          "Clients: to do the work we agreed on, and to keep the records that the law asks for",
          "Job applications: to decide about the job you applied for",
          "Technical logs: to run and protect the site, which is our legitimate interest",
        ],
      ],
      ["p", "We do not sell your details or add you to a mailing list. No decision about you is made by a computer alone."],
      ["h", "Who handles it"],
      ["p", "Each enquiry comes to us by email and is saved in our own customer system. Only our team can open it. These companies process the details on our behalf: Vercel (hosting), Neon (database), GitHub (encrypted backups), and Resend, Cloudflare and our mailbox provider (email)."],
      ["p", "We share details with others only when you ask us to, when a payment needs it, or when the law requires it. If you write to us on WhatsApp, WhatsApp handles the message under its own privacy policy."],
      ["h", "Where it is kept"],
      ["p", "These companies keep the details outside Sri Lanka. Our customer system is in Singapore. Some of the companies also work in other countries, such as the United States. The details are encrypted on their way."],
      ["h", "How long we keep it"],
      [
        "l",
        [
          "Enquiries: while we discuss your project, and after that only as long as we may need them for work together or for questions about it",
          "Client and payment records: as long as the tax and company laws require",
          "Job applications: until the job is decided, unless you agree that we keep yours for later",
          "Technical logs: a short time",
        ],
      ],
      ["p", "When we delete something, a copy can stay in our encrypted backups for a while, until newer backups replace them."],
      ["h", "Your rights"],
      ["p", "You can ask us to:"],
      [
        "l",
        [
          "show you the details we hold about you",
          "correct or complete them",
          "delete them",
          "stop using them, even if you agreed before",
        ],
      ],
      ["p", "Email {email}. This is free. We may ask you to show that it is really you. We answer in writing within one month. If we need more time, or cannot do what you ask, we tell you why."],
      ["p", "If you are not happy with our answer, you can complain to the Data Protection Authority of Sri Lanka, at www.dpa.gov.lk or info@dpa.gov.lk."],
      ["p", "Are your details in the Softro POS of a shop? Then please ask that shop. It keeps the details and decides about them, and we help the shop when it asks us."],
      ["h", "Cookies"],
      ["p", "This site does not use advertising or tracking cookies. If you choose light or dark, your own browser remembers it."],
      ["h", "Digital business cards"],
      ["p", "We count card views and button clicks by day, card and link source. These totals help us measure engagement. We do not store visitor identifiers in card analytics. Clicks do not confirm calls or saved contacts."],
      ["h", "Softro POS"],
      ["p", "Softro POS is our app for shop tills. A shop's sales, products, customers and staff details stay on the shop's own computer, and on a pen drive if the owner chooses to keep copies there. {name} does not receive them."],
      ["p", "When a shop asks us for help or a license, the app prepares a message with the shop's name, the app version and, for a license, a code for the computer. A problem report describes the computer and what went wrong, without sales, customers or staff details. We receive these only when the shop sends them."],
      ["p", "From version 1.2.0, the app also contacts our server by itself from time to time, to get its license and the bill for it. It sends only the code for the computer and the app version. Our server notes when that was. It also keeps the internet address for a short time, to stop misuse. Nothing about sales, products, customers or staff is sent."],
      ["p", "When a shop pays for the app on our payment page, we receive what is entered there, such as the amount, the date, a reference, an email address and the bank slip. We use this to check the payment, send the receipt and make the license, and we keep it with our payment records. If the page offers online payment, PayHere takes the payment. We never receive the full card number."],
      ["h", "Softro POS and Google Drive"],
      ["p", "The shop owner can choose to sign in with Google. Softro POS then saves backups and a small summary in the owner's own Google Drive. Backups hold all of the shop's data. The app can only see and change files that it made itself, never the owner's other files."],
      ["p", "The summary holds:"],
      [
        "l",
        [
          "sales, profit, discounts and expenses",
          "stock that is low or going out of date, and what to order",
          "forecasts of sales and payments",
          "the names of staff, with their sales, returns, cancelled bills, discounts and cash differences",
          "the names of customers who owe money, and how much",
          "the names of suppliers, and how much the shop owes them",
          "the state of the backups and the license, and the bill for the license with a link to pay it",
        ],
      ],
      ["p", "It holds no phone numbers, passwords or PINs. The forecasts and advice are worked out on the shop's own computer, without any AI service."],
      ["p", "The app reads the account's email address to show which account is used. The sign-in is kept encrypted on the shop's computer. The email address, the sign-in and the files go only between the owner's own devices and Google. We do not receive them, sell them, share them, or use them for advertising or to train AI."],
      ["p", "The use of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements."],
      ["p", "To stop, choose Sign out in the app under Settings, Backup, or remove Softro POS at myaccount.google.com/connections. The files stay in the owner's Google Drive until the owner deletes them there."],
      ["h", "Softro POS Owner, the phone app"],
      ["p", "Softro POS Owner shows the shop owner this summary on a phone. The owner signs in with the same Google account on Google's own screen, and the app never sees the password. It has the same limited access to Google Drive, reads only the summary, and changes nothing. The Google rules above apply to it too. The advice in the app comes from this summary. Nothing is sent to an AI service."],
      ["p", "The app keeps the last summary and the account's email address on the phone, so the figures can be seen without internet. We do not receive them. The app has no advertising and does not track its users."],
      ["p", "The figures can be locked with the phone's fingerprint, face or screen lock. The phone does that check itself and tells the app only whether it was the owner. The app never receives a fingerprint, a face or a PIN."],
      ["p", "Choosing Sign out in the app's Settings removes the summary and the email address from the phone. Removing Softro POS at myaccount.google.com/connections stops both apps."],
    ],
  },
  terms: {
    title: "Terms of use",
    description: "The terms for using the {name} website, including who owns its content and how a project's scope, price and timing are agreed.",
    blocks: [
      ["p", "By using this website, you agree to these terms."],
      ["h", "Content"],
      ["p", "The text, design and logo on this site belong to {name}. Client names and project images belong to their owners and appear with their knowledge."],
      ["h", "Information on this site"],
      ["p", "We keep this site accurate, but it describes our work in general terms. It is not an offer. The scope, price and timing of any project are agreed separately in writing."],
      ["h", "Links"],
      ["p", "This site links to other websites. We are not responsible for sites we do not run."],
      ["h", "Contact"],
      ["p", "Questions about these terms can be sent to {email}."],
    ],
  },
};
