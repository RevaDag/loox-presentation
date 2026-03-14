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
    title: 'The Formula for Quality Reviews',
    secondarySubtitle: '-Yam Cohen',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/MerchantDefault.png',
    bubbles: []

  },
  {
    id: 's02',
    title: 'Product Overview',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/MechantAndThePot.png',
    bubbles: [
      "Just another Tuesday in the Kingdom of Shopify.",
      "I was hunting for that one trick to spark some real growth,",
      "and that's when I stumbled upon a mysterious black pot."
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
      "There was a little wooden sign next to it: 'Give away some goods, and video reviews shall be granted.'",
      "Sounded amazing, right? But here was the catch: I had absolutely no clue who was on the other side.",
      "Who gets my product? What kind of review do they leave? It was a total black box."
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
      "Well, I’m an optimist. I didn't even blink.",
      "I grabbed my best apples and tossed them right into the pot."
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
      "Meanwhile, miles away outside the city walls, there’s an identical pot.",
      "And there is a massive, chaotic mob of reviewers,",
      "trying to catch whatever flies out of it first."
    ],
    visual: {
      type: 'list',
      items: [
        "The problem",
        "❌ Targeting Blindness: It’s a literal free-for-all. The fastest clicker wins the product, not necessarily the person who actually cares about your brand."
      ]
    }
  },
  {
    id: 's06',
    title: 'The Shocking Results',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/ShockingResults.png',
    bubbles: [
      "A few days go by. The magic works, and the reviews finally pop out of the pot.",
      "I unravel the scrolls, expecting pure gold... But I was shocked!"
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
    avatarState: 'neutral',
    cornerImage: '/images/My Images/GirlAndPot.png',
    bubbles: [
      "In the first video, the reviewer spent three entire minutes marveling at the magic pot itself!",
      "They were like, 'Look at this amazing pot that gave me a free apple!'... completely ignoring the actual product."
    ],
    visual: {
      type: 'list',
      items: [
        "Distraction:",
        "❌ Instructional Distraction: Reviewers are hyping up the platform (the pot) rather than focusing on the product (the apple)."
      ]
    }
  },
  {
    id: 's08',
    title: 'Off-Niche',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/DontLikeApple.png',
    bubbles: [
      "The second video... the guy didn’t even like apples. Honestly.",
      "He held it up to the camera, kinda shrugged, and put it down. Didn't even take a bite."
    ],
    visual: {
      type: 'list',
      items: [
        "Poor Targeting:",
        "❌ Off-Niche: They just wanted free stuff. They have zero interest in the category, so the review is hollow and useless."
      ]
    }
  },
  {
    id: 's09',
    title: 'Brand Damage',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/Clown.png',
    bubbles: [
      "Then I nervously open the third video...",
      "The reviewer is literally wearing full, terrifying clown makeup.",
    ],
    visual: {
      type: 'list',
      items: [
        "Brand Damage:",
        "❌ Brand Damage: Totally unhinged, bizarre content that actively hurts the brand's aesthetic and vibe."
      ]
    }
  },
  {
    id: 's09b',
    title: 'The Ultimate Betrayal',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/Mad.png',
    bubbles: [
      "But the real kicker? I threw six of my best apples into that pot.",
      "I only got three videos back. Half of them just took the goods and ran."
    ],
    visual: {
      type: 'list',
      items: [
        "Sunk Cost & Ghosting:",
        "❌ Ghosting & Sunk Costs: You pay up front, but the platform just leaks inventory into the void. A 50% fulfillment rate is agonizing."
      ]
    }
  },
  {
    id: 's10',
    title: 'The Strategic Crossroads',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/Crossroads.png',
    bubbles: [
      "Frustrated, heartbroken, and out of apples, I realized the magic was broken.",
      "I stood at a three-way crossroads. How do we actually fix this marketplace?"
    ],
    visual: {
      type: 'list',
      items: [
        "• A. The Automated Gatekeeper",
        "• B. The Reliability Engine",
        "• C. Merchant Agency"
      ]
    }
  },
  {
    id: 's14',
    title: 'Choosing the Path',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/PathC.png',
    bubbles: [
      "Deep down, I knew it had to be Path C: Merchant Agency.",
      "You can build the smartest AI in the world, but it still can't understand a brand's 'vibe' or truly feel out a creator's energy."
    ],
    visual: {
      type: 'list',
      items: [
        "Why Path C?",
        "• Subjectivity cannot be automated.",
        "• Solving the 'Post-Production Brief' Paradox.",
        "• Self-Correcting Ecosystem via Feedback Loops."
      ]
    }
  },
  {
    id: 's14b',
    title: 'Competitive Wisdom',
    subtitle: 'Consulting the Other Kingdoms',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/Castle.png',
    bubbles: [
      "But before rushing off to sketch wireframes and rewrite the magical laws, I took a breath.",
      "I looked across the borders to see how the other kingdoms were handling this.",
      "No point in reinventing the wheel if someone else already forged a good one."
    ],
    visual: {
      type: 'list',
      items: [
        "Lessons from the Neighbors",
        "• Billo: Uses an 'Application & Approval' flow to ensure selection agency.",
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
    cornerImage: '/images/My Images/Formula.png',
    bubbles: [
      "Alright. After shedding some tears over the lost apples, and taking notes from the neighbors, it was time to brew a better potion.",
      "Time to design the real solution."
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
      "First up: The Reviewer Trust Loop. We need to stop the free-for-all.",
      "If a creator does a great job, they get rewarded. If they ghost us, there are consequences.",
      "We will build this in three straightforward steps."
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
        "Review the Reviewer Form: We launch a post-submission rating interface. If a reviewer does a bad job, the merchant can flag it.",
        "Shadow Reliability Index: We secretly track everyone's score under the hood. Ghosted on a product? Score drops. Made a great video? Score goes up.",
        "Automated Feedback Loop: We show the reviewers their review's score. It naturally forces the community to self-correct."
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
        "• Automated Priority Distribution: We build Smart-Claim logic. Now, when I throw apples in the pot, the 5-star reviewers will get first dibs. The merchant does zero extra work, but gets top-tier videos.",
        "• Tiered Throttling: Those 1-star reviewers? They get put on probation. We restrict them to low-value items until they prove they can be trusted again."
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
        "Public Portfolios: We take that secret score and make it public. Give reviewers badges and visual 'resumes' to flex their quality.",
        "Merchant Selection: The final evolution. If I really want to protect my brand vibe, I can manually approve who gets my apples, this toggle is off by default."
      ]
    }
  },
  {
    id: 's17b',
    title: 'The "Pre-Claim" Contract',
    subtitle: 'Part 2',
    avatarState: 'neutral',
    bubbles: [],
    visual: {
      type: 'split',
      image: '/screenshots/pre-claim-contract.png',
      items: [
        "• The Gatekeeper: We ask a few specific Yes-No questions. Don't own a dog? You can't claim dog food. Simple.",
        "• Upfront Expectations: Reviewers see exactly what the merchant wants before they ever hit the 'claim' button.",
        "• Brief-to-AI: We take those exact merchant notes and feed them straight into the AI reviewer. It literally checks if the creator followed instructions.",
        "• Smart Toggling: We keep things fast by auto-approving high-score creators, but let the merchant flip the manual switch if they want more control."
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
        "❌ The Invisible Solution Logic: If the backend Reliability Index and automated \"Smart-Claim\" logic restore merchant trust and raise the fulfillment rate to 90%, adding a manual selection step becomes unnecessary overhead. Our goal is to solve the problem with the least amount of merchant effort possible."
      ]
    }
  },
  {
    id: 's18a',
    title: 'Risks',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/Risk.png',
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
        "❌ The risk: If top reviewers take everything, newbies never get a shot. The marketplace dries up.",
        "• The fix: We carve out a strict 'Newcomer Quota' so fresh talent always has a chance to build their score.",
        "",
        "Quality vs. Speed-to-Market",
        "❌ The risk: Giving merchants manual control slows everything down. They suffer from decision fatigue.",
        "• The fix: We create a hybrid model. The system auto-approves the best people by default, so it's hands-off, but the merchant can step in if they want to."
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
        "Claim Friction",
        "❌ The risk: If we make reviewers answer too many questions, they'll just close the app and walk away.",
        "• The fix: Hardcap the survey. Three questions maximum. Keep it fast.",
        "",
        "AI False Rejections",
        "❌ The risk: The AI gets confused and rejects a perfectly good video, completely enraging our best creators.",
        "• The fix: We only let the AI auto-reject if it is 95% confident. Otherwise, it gracefully flags it for human review."
      ]
    }
  },
  {
    id: 's19',
    title: 'Measuring the Magic (KPIs)',
    subtitle: 'How do we actually know if any of this magic works?',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/KPI.png',
    bubbles: [],
    visual: {
      type: 'list',
      items: [
        "Key Performance Indicato/+rs:",
        "• The North Star Metric: Do merchants come back? What percentage launch a second campaign within 60 days?",
        "• Average Merchant-to-Reviewer Rating: Are the videos actually getting better? We track the new feedback loop scores.",
        "• Reviewer Retention: Are our 5-star creators sticking around? If this drops, our AI is probably frustrating them with false rejections."
      ]
    }
  },
  {
    id: 's20',
    title: 'Summary: Restoring the Kingdom',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/Summary.png',
    bubbles: [
      "To sum it up: We are moving from a strategy of blindly hoping for the best, into a systematic engine of incentives.",
      "I get to guard my brand. I'm back in control. And my corner of the kingdom is thriving once again."
    ],
    visual: {
      type: 'list',
      items: [
        "The Moral of the Story:",
        "• Hope is not a strategy. Build incentives.",
        "• A brand's 'vibe' is worth protecting.",
        "• Give the merchant the keys to the kingdom."
      ]
    }
  },
  {
    id: 's21',
    title: 'Thank You',
    subtitle: 'Any questions?',
    avatarState: 'neutral',
    cornerImage: '/images/My Images/Thanks.png',
    bubbles: [
      "Thank you so much for your time and for coming on this journey with me.",
      "I'd be happy to answer any questions you might have!"
    ],
    visual: {
      type: 'list',
      items: [
        "• yamcohen@gmail.com",
        "• 054-460-5513"
      ]
    }
  }
];
