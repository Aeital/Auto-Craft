const BASE_URL = "http://localhost:5000";

export async function callAPI(mode, tone, format, input) {
  const endpointMap = {
    summarize: "/api/summarize",
    content:   "/api/create-content",
    caption:   "/api/generate-caption",
  };

  const bodyMap = {
    summarize: { text: input,   tone, outputFormat: format },
    content:   { prompt: input, tone, outputFormat: format },
    caption:   { topic: input,  tone, platform: "instagram" },
  };

  const res = await fetch(`${BASE_URL}${endpointMap[mode]}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bodyMap[mode]),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data.result;
}