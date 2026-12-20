export const contactPage = {
  hero: {
    eyebrow: "Book a Demo",
    title: "Bring the world-state question you need to answer.",
    description:
      "Give us the decision, the audience, and the alternatives. We will frame the walkthrough around how Priora models that question and what kind of answer plus confidence it can produce.",
    rail: [
      { label: "Best for", value: "Live commercial decisions", detail: "Questions that are still open before launch, spend, or message lock." },
      { label: "Bring", value: "Audience, options, deadline", detail: "Enough structure to model the system, not just talk about it." },
      { label: "Leave with", value: "A modeled point of view", detail: "How Priora would simulate the answer space around your decision." }
    ]
  },
  form: {
    title: "Bring the decision, the variables, and the uncertainty",
    note:
      "Tell us what the team is trying to decide, who the relevant groups are, and what alternatives are still alive. That is enough to make the conversation real.",
    fields: {
      firstName: "First name",
      lastName: "Last name",
      email: "Work email",
      title: "Job title",
      organization: "Organization",
      message: "What world-state question are you trying to answer?"
    },
    submit: "Book Demo",
    successTitle: "Demo request captured.",
    successText: "This prototype preserves locale and shows a confirmation state. Connect it to your CRM before production.",
    successReset: "Send another request"
  },
  aside: {
    cards: [
      { title: "Best inputs", text: "Audience, decision alternatives, timing, constraints, and the confidence you need to move." },
      { title: "Best fit", text: "Launch choices, message selection, concept screening, pricing, positioning, and segment response." },
      { title: "What to expect", text: "A walkthrough centered on modeling the answer space, not a generic demo script." }
    ]
  }
};
