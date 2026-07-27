import { StageField, StageName, ScoreWeights } from "@/types/fish-tank";

export const STAGES: StageName[] = [
  "Idea",
  "Problem Validation",
  "Market Research",
  "Competitive Landscape",
  "Competitive Advantage",
  "Monetization",
  "Lean Scope",
  "Go To Market",
  "Score Review",
  "Validation",
  "Build",
  "Scale",
  "Archive",
];

export const ACTIVE_STAGES = STAGES.filter((stage) => stage !== "Archive");

export const DEFAULT_SCORE_WEIGHTS: ScoreWeights = {
  pain: 20,
  market: 15,
  speed_to_revenue: 20,
  advantage: 20,
  complexity: 10,
  strategic_fit: 15,
};

export const DECISION_COPY = {
  green: "Strong candidate with supportive fundamentals.",
  yellow: "Promising, but needs sharper evidence or tighter scope.",
  red: "Weak fit right now; refine or archive with intent.",
} as const;

export const STAGE_DESCRIPTIONS: Record<StageName, string> = {
  Idea: "Capture the raw concept, source, and why it matters.",
  "Problem Validation": "Test whether the pain is real and frequent.",
  "Market Research": "Understand demand, market shape, and urgency.",
  "Competitive Landscape": "Map competitors, substitutes, and gaps.",
  "Competitive Advantage": "Clarify why Ryan and Gavriil can win.",
  Monetization: "Define how revenue starts and who pays.",
  "Lean Scope": "Strip to the smallest testable version.",
  "Go To Market": "Name the first audience, channel, and motion.",
  "Score Review": "Review weighted score and judgment notes together.",
  Validation: "Track experiments, pilots, and signal quality.",
  Build: "Ideas actively moving into execution.",
  Scale: "Focus on repeatability and leverage.",
  Archive: "Parked or killed ideas preserved with reasons.",
};

export const STAGE_FIELDS: Record<StageName, StageField[]> = {
  Idea: [
    {
      key: "spark",
      label: "What sparked this idea?",
      placeholder: "Describe the conversation, pattern, or observation that created the idea.",
    },
    {
      key: "core_thesis",
      label: "Core thesis",
      placeholder: "State the simplest version of the bet being made.",
    },
  ],
  "Problem Validation": [
    {
      key: "target_user",
      label: "Target user",
      placeholder: "Who feels the pain most acutely?",
    },
    {
      key: "pain_evidence",
      label: "Pain evidence",
      placeholder: "List quotes, behaviors, or recurring workarounds.",
    },
  ],
  "Market Research": [
    {
      key: "market_shape",
      label: "Market shape",
      placeholder: "Summarize market size, urgency, and buying motion.",
    },
    {
      key: "demand_signals",
      label: "Demand signals",
      placeholder: "Capture search behavior, budgets, or demand proxies.",
    },
  ],
  "Competitive Landscape": [
    {
      key: "direct_competitors",
      label: "Direct competitors",
      placeholder: "List who already serves this space and how.",
    },
    {
      key: "substitutes",
      label: "Substitutes and workarounds",
      placeholder: "Document spreadsheets, agencies, services, or existing SaaS alternatives.",
    },
  ],
  "Competitive Advantage": [
    {
      key: "advantage_thesis",
      label: "Advantage thesis",
      placeholder: "Why should this team win instead of a generic builder?",
    },
    {
      key: "assets",
      label: "Existing assets",
      placeholder: "List relationships, distribution, domain insight, or execution strengths.",
    },
  ],
  Monetization: [
    {
      key: "buyer",
      label: "Buyer",
      placeholder: "Who pays first and why now?",
    },
    {
      key: "pricing_model",
      label: "Pricing model",
      placeholder: "Describe the simplest revenue model worth testing.",
    },
  ],
  "Lean Scope": [
    {
      key: "mvp_scope",
      label: "Lean scope",
      placeholder: "Define the smallest shippable or sellable version.",
    },
    {
      key: "cuts",
      label: "Intentional cuts",
      placeholder: "List what is deliberately excluded from the first version.",
    },
  ],
  "Go To Market": [
    {
      key: "first_icp",
      label: "First ICP",
      placeholder: "Name the first customer segment to pursue.",
    },
    {
      key: "launch_motion",
      label: "Launch motion",
      placeholder: "Describe the first channel, outreach, or launch plan.",
    },
  ],
  "Score Review": [
    {
      key: "decision_notes",
      label: "Decision notes",
      placeholder: "Capture why the score should or should not drive the decision.",
    },
    {
      key: "open_questions",
      label: "Open questions",
      placeholder: "What must be answered before Validation or Build?",
    },
  ],
  Validation: [
    {
      key: "validation_plan",
      label: "Validation plan",
      placeholder: "Describe experiments, interviews, pilots, or proof points.",
    },
    {
      key: "success_criteria",
      label: "Success criteria",
      placeholder: "Define what evidence would justify moving forward.",
    },
  ],
  Build: [
    {
      key: "build_scope",
      label: "Build scope",
      placeholder: "What is being built now, and what is out of scope?",
    },
    {
      key: "delivery_risks",
      label: "Delivery risks",
      placeholder: "Call out the main execution constraints or risks.",
    },
  ],
  Scale: [
    {
      key: "expansion_path",
      label: "Expansion path",
      placeholder: "What becomes repeatable or scalable here?",
    },
    {
      key: "operational_leverage",
      label: "Operational leverage",
      placeholder: "Explain the systems, automation, or distribution leverage.",
    },
  ],
  Archive: [
    {
      key: "archive_reason",
      label: "Archive reason",
      placeholder: "Why was this parked or killed?",
    },
    {
      key: "revival_trigger",
      label: "Revival trigger",
      placeholder: "What would need to change for this to become active again?",
    },
  ],
};
