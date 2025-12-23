export const mockReport = {
  policyHolder: "Arjun Mehta",
  policyName: "Optima Restore",
  insurer: "HDFC ERGO",
  verdict: "Sufficient, with gaps",
  verdictLabel: "As of today, based on age (32) and city (Mumbai).",
  why: "Your ₹10L sum insured is adequate for most hospitalizations in Mumbai today, but you lack coverage for consumables and have a room rent limit that could trigger proportionate deductions.",
  
  whatYouAreCoveredFor: [
    "Base Sum Insured of ₹10,00,000 which automatically restores by 100% after the first claim.",
    "Pre and post-hospitalization expenses covered for 60 and 180 days respectively.",
    "No co-payment required for treatments at network hospitals."
  ],
  
  whereItCanHurt: [
    "Room rent capped at Single Private Room; upgrading to a Suite will trigger ~20% deduction on the entire bill.",
    "Non-medical expenses (consumables like gloves, masks) are not covered, which can be 5-10% of the bill."
  ],
  
  scenarios: [
    {
      condition: "Dengue Hospitalization",
      cost: "₹80,000 - ₹1.2L",
      coverage: "Fully Covered",
      outOfPocket: "₹2,000 (Consumables)",
      status: "good"
    },
    {
      condition: "Appendectomy (Surgery)",
      cost: "₹1.5L - ₹2.5L",
      coverage: "Mostly Covered",
      outOfPocket: "₹5,000 - ₹8,000",
      status: "good"
    },
    {
      condition: "Critical Illness (e.g. Cardiac)",
      cost: "₹6L - ₹8L",
      coverage: "Covered",
      outOfPocket: "₹25,000+ (Consumables & Limits)",
      status: "warning"
    }
  ],

  policySummary: [
    { label: "Sum Insured", value: "₹10,00,000" },
    { label: "Room Rent Limit", value: "Single Private Room" },
    { label: "Co-pay", value: "None" },
    { label: "Pre/Post Hospitalization", value: "60 / 180 Days" },
    { label: "No Claim Bonus", value: "50% per year (Max 100%)" },
    { label: "Zone / Geography", value: "Zone 1 (All India)" }
  ],

  waitingPeriods: [
    { condition: "Pre-existing Diseases", period: "2 Years remaining" },
    { condition: "Specific Slow Diseases (Hernia, etc.)", period: "1 Year remaining" }
  ],

  gaps: {
    serious: [
      {
        title: "Room Rent Linking Clause Risk",
        description: "If you pick a room category higher than 'Single Private Room', all associated medical charges (doctor fees, nursing, OT) will be reduced proportionately. This is a major financial risk."
      }
    ],
    minor: [
      {
        title: "Consumables Not Covered",
        description: "Items like PPE kits, gloves, and syringes are not payable. This usually costs ₹2k-₹10k per hospitalization."
      },
      {
        title: "Ambulance Limit",
        description: "Capped at ₹2,000 per hospitalization. Private cardiac ambulances often cost more."
      }
    ]
  },

  clauseExplanations: [
    {
      title: "Restoration Benefit",
      text: "If you use up your ₹10L limit, the insurer refills it instantly for the next unrelated claim. Note: It cannot be used for the same illness in the same year."
    }
  ],

  summary: "This is a solid Tier-1 policy with good restoration benefits and comprehensive pre/post coverage. The main downside is the strict room rent definition and lack of consumable coverage.",

  recommendations: [
    {
      type: "action",
      title: "Stick to Single Private Room",
      description: "Strictly avoid upgrading to a Deluxe room or Suite to prevent proportionate deduction penalties."
    },
    {
      type: "upgrade",
      title: "Add a Super Top-up",
      description: "Consider a ₹90L super top-up with a ₹10L deductible. It costs ~₹2k/year and boosts your total cover to ₹1Cr, protecting against medical inflation."
    },
    {
      type: "rider",
      title: "Get a Consumables Rider",
      description: "Ask your insurer for a 'Non-Medical Expenses' rider to cover the 5-10% out-of-pocket cost for gloves, masks, and kits."
    }
  ]
};
