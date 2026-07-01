const EMOJI_RULES: [RegExp, string][] = [
  [/chicken|kfc|nugget|wing|drumstick/i, "🍗"],
  [/fries|chips/i, "🍟"],
  [/coleslaw|slaw|salad/i, "🥗"],
  [/pepsi|cola|coke|soda/i, "🥤"],
  [/latte|coffee|matcha|tea/i, "🍵"],
  [/croissant|pastry/i, "🥐"],
  [/bread|toast|bagel/i, "🍞"],
  [/yogurt|yoghurt/i, "🥣"],
  [/berry|berries/i, "🍓"],
  [/pizza/i, "🍕"],
  [/burger/i, "🍔"],
  [/rice/i, "🍚"],
  [/egg/i, "🥚"],
];

export function getFoodEmoji(name: string): string {
  const rule = EMOJI_RULES.find(([pattern]) => pattern.test(name));
  return rule ? rule[1] : "🍽️";
}
