interface SerperOrganicResult {
  title?: string;
  snippet?: string;
  link?: string;
}

export interface FoodSearchResult {
  title: string;
  snippet: string;
  link: string;
  domain: string;
}

function extractDomain(link: string): string {
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export async function searchFoodContext(query: string): Promise<FoodSearchResult[]> {
  const apiKey = process.env.SERPER_API_KEY;
  if (!apiKey) return [];

  const response = await fetch("https://google.serper.dev/search", {
    method: "POST",
    headers: {
      "X-API-KEY": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ q: `${query} nutrition facts calories` }),
  });

  if (!response.ok) return [];

  const data = (await response.json()) as { organic?: SerperOrganicResult[] };
  const organic = Array.isArray(data.organic) ? data.organic : [];

  return organic
    .filter((item) => item.link)
    .slice(0, 6)
    .map((item) => ({
      title: item.title ?? "",
      snippet: item.snippet ?? "",
      link: item.link ?? "",
      domain: extractDomain(item.link ?? ""),
    }));
}
