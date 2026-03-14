import type { ReactNode } from 'react';

// AvatarState is kept for type compatibility but is ignored in the UI for this theme.
export type AvatarState = 'neutral' | 'thinking' | 'surprised' | 'happy' | 'serious' | 'pointing' | 'celebrating' | 'mindblown' | 'shrugging' | 'facepalm' | 'cool';

export interface SlideData {
  id: string;
  title: string;
  subtitle?: string;
  secondarySubtitle?: string;
  avatarState: AvatarState;
  bubbles: string[];
  cornerImage?: string; // Optional property to override the bottom-right image
  visual?: {
    type: 'list' | 'mockup' | 'chart' | 'split';
    items?: string[];
    content?: ReactNode | string;
    image?: string;
  };
}

export const slides: SlideData[] = [
  {
    id: 's01',
    title: 'Smart Guardrails',
    subtitle: 'The Formula for Quality Reviews',
    avatarState: 'neutral',
    bubbles: [
      "- Yam Cohen"
    ]
  },
  {
    id: 's02',
    title: 'Product Overview',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/MechantAndThePot.png',
    bubbles: [
      "It was another day in the bustling Kingdom of Shopify.",
      "Searching for growth, I came across a magical black pot."
    ],
    visual: {
      type: 'list',
      items: [
      ]
    }
  },
  {
    id: 's03',
    title: 'The Promise',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/PotAndSign.png',
    bubbles: [
      "Next to the pot was a sign: 'Give away some goods, and video reviews shall be granted.'",
      "But there was a catch. I didn't know who would receive my product or what review I'd get in return.",
      "It was a complete 'Black Box'."
    ],
    visual: {
      type: 'list',
      items: [
        "The Magic Exchange",
        "• Promise: Goods for Video Reviews.",
        "• The Catch: The Black Box. Total uncertainty on the outcome."
      ]
    }
  },
  {
    id: 's04',
    title: 'The Investment',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/MerchantThrowApples.png',
    bubbles: [
      "Hoping for the best, I didn't think twice.",
      "I threw my best apples into the magic pot."
    ],
    visual: {
      type: 'list',
      items: []
    }
  },
  {
    id: 's05',
    title: 'The Marketplace Chaos',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/ReviewersAndPot.png',
    bubbles: [
      "Outside the kingdom walls, there is an identical pot.",
      "Many reviewers are crowded around it, elbowing each other",
      "Wanting to catch the free products first."
    ],
    visual: {
      type: 'list',
      items: [
        "The problem",
        "❌ Targeting Blindness: Speed beats relevance - The first to apply is not necessarily the suitable reviewer."
      ]
    }
  },
  {
    id: 's06',
    title: 'The Shocking Results',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/ShockingResults.png',
    bubbles: [
      "Days passed. The reviews finally came back.",
      "I opened the scrolls, and was entirely shocked by what I saw."
    ],
    visual: {
      type: 'list',
      items: [
      ]
    }
  },
  {
    id: 's07',
    title: 'Instructional Distraction',
    secondarySubtitle: 'Issue 1',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/GirlAndPot.png',
    bubbles: [
      "One reviewer just spent the whole video talking about the magic pot.",
      "They talked about the platform, instead of my apples!"
    ],
    visual: {
      type: 'list',
      items: [
        "Distraction:",
        "❌ Reviewers are focused on the platform (the pot) rather than the product (the apple)."
      ]
    }
  },
  {
    id: 's08',
    title: 'Off-Niche',
    secondarySubtitle: 'Issue 2',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/ReviewerShrugs.png',
    bubbles: [
      "Another reviewer didn't even like apples.",
      "They didn't try them, they just held them up to the crystal ball and shrugged."
    ],
    visual: {
      type: 'list',
      items: [
        "Poor Targeting:",
        "❌ Reviewer dislikes the niche. Refuses to test the product."
      ]
    }
  },
  {
    id: 's09',
    title: 'Brand Damage',
    secondarySubtitle: 'Issue 3',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/ClownReviewer.png',
    bubbles: [
      "The next reviewer was wearing clown makeup... producing entirely bizarre content for my apples."
    ],
    visual: {
      type: 'list',
      items: [
        "Brand Damage:",
        "❌ Reviews shot in clown makeup for no logical reason."
      ]
    }
  },
  {
    id: 's09b',
    title: 'Issue 4 - The Ultimate Betrayal',
    avatarState: 'neutral',
    bubbles: [
      "And the true kicker? Although I gave away 6 apples, I only got 3 reviews back.",
      "A mysterious 50% drop-off in fulfillment."
    ],
    visual: {
      type: 'list',
      items: [
        "Sunk Cost & Ghosting:",
        "❌ Paid in full: 6 apples given.",
        "❌ Ghosting: Only 3 reviews evaluated."
      ]
    }
  },
  {
    id: 's10',
    title: 'The Strategic Crossroads',
    avatarState: 'neutral',
    bubbles: [
      "Frustrated and sad, I faced a 3-way crossroad to fix the magic.",
      "How do I restore honor and quality to the Reviewers.com marketplace?"
    ]
  },
  {
    id: 's11',
    title: 'Path A - The AI Gatekeeper',
    avatarState: 'neutral',
    bubbles: [
      "Path A involves upgrading our automated verification to act as a strict Gatekeeper.",
      "We build Golems to catch errors before they even reach the merchant."
    ],
    visual: {
      type: 'list',
      items: [
        "Path A: The Automated Gatekeeper",
        "• Upgrade AI checks on video size, lighting, and audio.",
        "• Catch obvious errors automatically."
      ]
    }
  },
  {
    id: 's12',
    title: 'Path B - The Reliability Engine',
    avatarState: 'neutral',
    bubbles: [
      "Path B involves fixing the 'ghosting' issue through punishment and enforcement.",
      "We build an engine to ensure I get the exact quantity I paid for."
    ],
    visual: {
      type: 'list',
      items: [
        "Path B: The Reliability Engine",
        "• Focus purely on volume fulfillment.",
        "• Guarantee I get 6 reviews for 6 apples."
      ]
    }
  },
  {
    id: 's13',
    title: 'Path C - Merchant Agency',
    avatarState: 'neutral',
    bubbles: [
      "Path C involves the hardest, but most vital shift:",
      "Shifting power back to merchants like me, letting us vet the 'who' and define the 'what'."
    ],
    visual: {
      type: 'list',
      items: [
        "Path C: Merchant Control",
        "• Give merchants the keys to curation.",
        "• Let us set the rules of the quest before shipping."
      ]
    }
  },
  {
    id: 's14',
    title: 'Choosing the Path',
    avatarState: 'neutral',
    bubbles: [
      "I knew I had to choose Path C: Merchant Agency.",
      "AI alone isn't a Seer; it can't automate 'vibes' or brand fit.",
      "And sending 10 apples just to get 10 bad reviews is a worse defeat than getting 5 great ones. We must encode subjectivity."
    ],
    visual: {
      type: 'list',
      items: [
        "Why Path C?",
        "• AI cannot automate subjectivity and 'vibes'.",
        "• Volume < Quality: 10 bad reviews hurts more than 5 great ones.",
        "• We must 'Encode Subjectivity'."
      ]
    }
  },
  {
    id: 's14b',
    title: 'Competitive Wisdom',
    subtitle: 'Consulting the Other Kingdoms',
    avatarState: 'neutral',
    bubbles: [
      "Before writing new laws, I consulted the other kingdoms to see their magic."
    ],
    visual: {
      type: 'list',
      items: [
        "Lessons from the Neighbors:",
        "• Realm of Billo: Uses an 'Application & Approval' flow to ensure selection agency.",
        "• Bazaarvoice: Leverages Pre-Qualification Surveys to ensure only eligible reviewers claim products.",
        "• Influee.io: Focuses on a Creators Database to browse history and 'vibe' before shipping."
      ]
    }
  },
  {
    id: 's14c',
    title: 'Billo',
    subtitle: 'Application & Approval',
    avatarState: 'neutral',
    bubbles: [],
    visual: {
      type: 'split',
      image: '/screenshots/Billo1.png',
      items: [
        "Instead of a first-come, first-served claim system, Billo uses an 'Application & Approval' flow.",
        "Merchants post a task, and creators apply. The merchant can view a creator's past video portfolio and their average rating.",
        "Merchants rate creators on a scale of 1–5 stars. Low-rated creators lose access to high-value campaigns, creating a self-policing quality bar."
      ]
    }
  },
  {
    id: 's14d',
    title: 'Billo',
    subtitle: 'AI Script Generation',
    avatarState: 'neutral',
    bubbles: [],
    visual: {
      type: 'split',
      image: '/screenshots/Billo2.png',
      items: [
        "Another cool feature of Billo is the generated scripts while creating a campaign."
      ]
    }
  },
  {
    id: 's14e',
    title: 'Bazaarvoice',
    subtitle: 'Pre-Qualification Surveys',
    avatarState: 'neutral',
    bubbles: [],
    visual: {
      type: 'split',
      image: '/screenshots/baazarvoice.png',
      items: [
        "Reviewers must pass custom brand surveys to 'unlock' the product. Only those who meet specific criteria are eligible to claim.",
        "A tiered status system where high-quality, reliable reviewers earn higher scores, granting them exclusive access to premium, high-value products."
      ]
    }
  },
  {
    id: 's14f',
    title: 'Influee.io',
    subtitle: 'Focus on Quality Matches',
    avatarState: 'neutral',
    bubbles: [],
    visual: {
      type: 'split',
      image: '/screenshots/Influee.png',
      items: [
        "It uses an Application-Based Flow. Instead of someone 'claiming' your product, you get a list of creators who *want* to work with you.",
        "You can browse their full video history and see if their vibe matches yours before sending the product."
      ]
    }
  },
  {
    id: 's15',
    title: 'The Formula',
    avatarState: 'neutral',
    bubbles: [
      "After deeply understanding the problem and drawing inspiration from other products' solutions,",
      "I can now design my approach."
    ],
    visual: {
      type: 'list',
      items: [
        ""
      ]
    }
  },
  {
    id: 's15b',
    title: 'Reviewers Trust Loop',
    subtitle: 'Part 1',
    avatarState: 'neutral',
    bubbles: [
      "This solution transforms the platform into a merit-based ecosystem by creating a continuous loop of accountability. ",
      "Since this is a large-scale solution, I'll prioritize and break it into phases:"
    ],
    visual: {
      type: 'list',
      items: [
        "• Data Collection & Quality Incentives",
        "• Algorithmic Quality Control",
        "• Transparency & Total Merchant Agency"
      ]
    }
  },
  {
    id: 's15c',
    title: 'Phase 1 - The Foundation',
    subtitle: 'Data Collection & Quality Incentives (High Priority / Low Friction)',
    avatarState: 'neutral',
    bubbles: [],
    visual: {
      type: 'split',
      image: '/screenshots/rate-reviewer.png',
      items: [
        "Review the Reviewer Form: Launch the post-submission rating interface. This is the primary data source needed to fix the trust gap.",
        "Shadow Reliability Index: Implement the backend algorithm to track fulfillment, ghosting, and merchant satisfaction.",
        "Automated Feedback Loop: Provide reviewers with their ratings to set a clear quality standard and \"self-correct\" the community."
      ]
    }
  },
  {
    id: 's16',
    title: 'Phase 2 - Intelligent Automation',
    subtitle: 'Algorithmic Quality Control (High Priority / Scale)',
    avatarState: 'neutral',
    bubbles: [],
    visual: {
      type: 'list',
      items: [
        "Automated Priority Distribution: The Smart-Claim logic. Instead of a free-for-all, the system offers products to top-rated reviewers first. This ensures the best talent gets the inventory without the merchant lifting a finger.",
        "Tiered Throttling: Automatically restrict low-scoring reviewers to low-value items or probation periods until their reliability improves."
      ]
    }
  },
  {
    id: 's17',
    title: 'Phase 3 - The "Glass Box"',
    subtitle: 'Transparency & Total Merchant Agency (Medium Priority / High Friction)',
    avatarState: 'neutral',
    bubbles: [],
    visual: {
      type: 'split',
      image: '/screenshots/reviewer-profile.png',
      items: [
        "Public Reviewer Portfolios: Turn the backend data into a visual \"resume\" (past videos + reliability badges) that reviewers can take pride in.",
        "Reviewers Selection: The final evolution. Provide a manual \"Apply & Approve\" flow for merchants who want total control over their brand \"vibe,\" while keeping the automated option as the default for everyone else."
      ]
    }
  },
  {
    id: 's17b',
    title: 'The "Pre-Claim" Contract',
    subtitle: 'Part 2',
    avatarState: 'neutral',
    bubbles: [
    ],
    visual: {
      type: 'split',
      image: '/screenshots/pre-claim-contract.png',
      items: [
        "• Customizable questions that prevent unqualified reviewers from claiming products they can't realistically test.",
        "• Brand Notes Relocation:  Reviewers see brand notes at the start of the journey, ensuring they understand expectations before filming (not just at upload).",
        "• Brief-to-AI: A dynamic feedback loop where the Merchant's specific notes are fed into the LLM to verify content accuracy during submission.",
        "• \"Smart-Auto-Approve\" Toggle: By default, auto-approves top-tier reviewers based on their Reliability Index, but merchants can toggle this off for absolute manual control."
      ]
    }
  },
  {
    id: 's18',
    title: 'What I Won\'t Do',
    avatarState: 'neutral',
    bubbles: [
      "Although the \"Glass Box\" approach is appealing and increases transparency around who reviews ",
      "merchant products, it adds friction and introduces another manual step for merchants."
    ],
    visual: {
      type: 'list',
      items: [
        "Strategic Boundaries:",
        "❌ No Forced Transition to Phase 3 (Manual Selection): I will not automatically proceed to building manual Reviewer Portfolios or the Selection Dashboard if Phase 1 and 2 successfully move our KPIs.",
        "❌ The Invisible Solution Logic: If the backend Reliability Index and automated \"Smart-Claim\" logic restore merchant trust and raise the fulfillment rate to 90%, adding a manual selection step becomes unnecessary overhead. Our goal is to solve the problem with the least amount of merchant effort possible"
      ]
    }
  },
  {
    id: 's18a',
    title: 'Risks',
    avatarState: 'neutral',
    bubbles: [
      "\"You can't win without taking some risks in life.\""
    ]
  },
  {
    id: 's18b',
    title: 'Marketplace Imbalances',
    avatarState: 'neutral',
    bubbles: [],
    visual: {
      type: 'list',
      items: [
        "The \"Rich Get Richer\" Cycle",
        "The risk: By prioritizing top-rated reviewers, new reviewers may find it impossible to enter. This shrinks the pool and slows fulfillment.",
        "The mitigation: Implement a \"Newcomer Quota\" to ensure a percentage of claims are reserved for unrated users.",
        "",
        "Quality vs. Speed-to-Market",
        "The risk: Shifting to \"Merchant Selection\" adds manual work. Merchants may face \"decision fatigue\" and campaigns stall.",
        "The mitigation: A hybrid \"Opt-In\" model with a \"Smart-Auto-Approve\" toggle. System defaults to auto-approve based on Reliability Index."
      ]
    }
  },
  {
    id: 's18c',
    title: 'Friction and Technical Complexity',
    avatarState: 'neutral',
    bubbles: [],
    visual: {
      type: 'list',
      items: [
        "Claim Friction & Drop-off",
        "The risk: Adding mandatory \"Yes-No\" questions increases cognitive load. This could lead to fewer claimed products.",
        "The mitigation: Limit the mandatory questions to a maximum of three.",
        "",
        "AI False Rejections",
        "The risk: Feeding merchant notes into an LLM increases the risk of \"false negatives\" (e.g. failing to recognize product texture). This frustrates good reviewers.",
        "The mitigation: AI Confidence Thresholding. Only auto-reject if confidence is above 95%, and provide specific feedback on how to improve."
      ]
    }
  },
  {
    id: 's19',
    title: 'Measuring the Magic (KPIs)',
    avatarState: 'neutral',
    bubbles: [
      "How do we know the formula is working? We track the numbers.",
      "Our North Star is whether I return to the pot for a second quest."
    ],
    visual: {
      type: 'list',
      items: [
        "Key Performance Indicators:",
        "• The Repeat Quest: Merchant Retention Rate (North Star).",
        "• The Quality Bar: Average Merchant-to-Reviewer Rating.",
        "• Closing the Gap: Moving fulfillment from 50% to 85-90%."
      ]
    }
  },
  {
    id: 's20',
    title: 'Summary: Restoring the Kingdom',
    avatarState: 'neutral',
    bubbles: [
      "I am moving from a strategy of hope to a system of incentives.",
      "I guard my brand. I am back in control, and my corner of the Kingdom of Shopify is thriving once again."
    ],
    visual: {
      type: 'list',
      items: [
        "Reviewers.com: The Magic Ingredient",
        "• Moving from hope to incentives.",
        "• Guarding the brand.",
        "• Empowering the Merchant."
      ]
    }
  }
];
