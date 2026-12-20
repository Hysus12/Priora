export const proofPage = {
  hero: {
    eyebrow: "Data",
    title: "Capability and data now live together.",
    description:
      "The benchmark view moved into Product so buyers can see what Priora does and how it is measured in the same place."
  },
  redirect: {
    title: "Open Product to see the data section.",
    text: "That page now holds the version comparison and the published-survey comparison.",
    button: "Go to Product"
  },
  heldOut: {
    title: "Version benchmark",
    text: "Compared against the previous generation.",
    charts: [
      {
        title: "Average response-share accuracy",
        note: "Higher is better",
        rows: [
          { label: "Priora-Gno 2.0 / group benchmark", value: 93.4, variant: "accent" },
          { label: "Priora-Gno 1.5 / group benchmark", value: 84.9, variant: "baseline" },
          { label: "Priora-Gno 2.0 / temporal benchmark", value: 92.7, variant: "accent" },
          { label: "Priora-Gno 1.5 / temporal benchmark", value: 84.8, variant: "baseline" }
        ]
      },
      {
        title: "Winning-option accuracy",
        note: "Higher is better",
        rows: [
          { label: "Priora-Gno 2.0 / group benchmark", value: 77.4, variant: "accent" },
          { label: "Priora-Gno 1.5 / group benchmark", value: 43.9, variant: "baseline" },
          { label: "Priora-Gno 2.0 / temporal benchmark", value: 70.1, variant: "accent" },
          { label: "Priora-Gno 1.5 / temporal benchmark", value: 53.5, variant: "baseline" }
        ]
      }
    ],
    summaryCards: [
      { label: "Less share error", value: "56%", detail: "Versus Priora-Gno 1.5 on the group benchmark." },
      { label: "More winner accuracy", value: "+33.5 pts", detail: "Lift over Priora-Gno 1.5 on the same test." }
    ]
  },
  reconstruction: {
    title: "Published survey comparison",
    text: "A randomized comparison against published survey results.",
    cards: [
      { value: "85.4%", title: "Average share accuracy", detail: "Across the randomized comparison set." },
      { value: "14.6 pts", title: "Average share error", detail: "Readable distance from the published survey result." }
    ]
  }
};
