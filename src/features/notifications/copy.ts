export interface NotificationCopy {
  title: string;
  body: string;
}

export const BREAKFAST_COPY: NotificationCopy[] = [
  { title: "Yo, breakfast? 👀", body: "Your stomach filed a missing person report. Log something." },
  { title: "Rise and grind 🌅", body: "Coffee doesn't count as a food group. Tell us what you actually ate." },
  { title: "Breakfast check-in 🍳", body: "Even toast deserves the spotlight. Log it before it's forgotten." },
];

export const LUNCH_COPY: NotificationCopy[] = [
  { title: "Lunch o'clock 🍜", body: "Whatever's on that plate, it wants to be logged. Let it shine." },
  { title: "Midday plot twist 🌀", body: "Did you eat lunch or did lunch eat your memory? Log it now." },
  { title: "Hey, quick favor 🙋", body: "Drop your lunch in Calo before it becomes a distant memory." },
];

export const DINNER_COPY: NotificationCopy[] = [
  { title: "Dinner's calling 📞", body: "Pick up. It's your macros. They miss you." },
  { title: "Last call for logs 🌙", body: "One more entry and today's streak stays alive. No pressure. (Some pressure.)" },
  { title: "Evening vibes 🍝", body: "Log tonight's meal and let future-you thank present-you." },
];

export function pickRandom(list: NotificationCopy[]): NotificationCopy {
  return list[Math.floor(Math.random() * list.length)];
}
