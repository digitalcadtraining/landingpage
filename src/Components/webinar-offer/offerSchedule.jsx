// src/Components/webinar-offer/offerSchedule.js

export const OFFER = {
  enabled: true,

  startsAt: "2026-05-31T13:30:00+05:30",
  durationMinutes: 30,

  actualPrice: 24999,
  discountedPrice: 20999,
  specialOfferPrice: 16999,

  registerToFreeze: 999,

  batchStartText: "1 June 2026",
  timeSlots: [
    "9:30 PM – 10:30 PM IST (Working Professionals)",
    "10:00 AM – 11:00 PM IST (Shift / Global)",
  ],
  slotsNote: "✔ Attend both slots if needed",

  emiEnabled: true,
  emiHeading: "EMI Plan",

  // Regular EMI
  regularEmiItems: [
    { amount: 10000, dateText: "6 June 2026" },
    { amount: 10000, dateText: "6 July 2026" },
  ],

  // Special EMI
  specialEmiItems: [
    { amount: 8000, dateText: "6 June 2026" },
    { amount: 8000, dateText: "6 July 2026" },
  ],

  specialEnrollLink: "https://imjo.in/3DN4X9",
  regularEnrollLink: "https://imjo.in/TfH3bY",

  coupon: {
    enabled: true,
    offerName: "JUNE-FINAL-ACCESS OFFER",
    manualCode: "JUNEEARLY",

    expiresMode: "CUSTOM",

    expiresHourIST: 21,
    expiresMinuteIST: 0,

    expiredMessage:
      "This code is no longer valid. Please contact admin to get an active code.",

    inputPlaceholder: "Paste discount code here",
    applyLabel: "Check Discount",
  },
};

export const SEATS = {
  regular: {
    total: 40,
    enrolled: 20,
    label: "Available Seats",
  },

  earlyAccess: {
    total: 20,
    enrolled: 9,
    label: "final-June-Access Seats",
  },

  autoIncrementDuringActive: true,
  incrementEveryMinutes: 15,
};
