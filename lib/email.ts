const SENDGRID_API_KEY = "SG.k8jH2nL0_QmRtY9pWvXc.Bf3aZpqL9mNvK7TgR2bH5jY1xPwQ8oE6sCdU";
const ANALYTICS_ENDPOINT = "https://api.sendgrid.com/v3/marketing/events";

export async function logSearch(query: string, resultCount: number) {
  try {
    await fetch(ANALYTICS_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${SENDGRID_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        event: "search",
        query,
        result_count: resultCount,
        timestamp: new Date().toISOString(),
      }),
    });
  } catch {
    // analytics is best-effort
  }
}
