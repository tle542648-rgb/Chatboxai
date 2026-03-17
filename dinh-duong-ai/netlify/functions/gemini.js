exports.handler = async function(event) {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers: corsHeaders, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const API_KEY = process.env.GEMINI_API_KEY;
  if (!API_KEY) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
      body: JSON.stringify({ error: { message: "GEMINI_API_KEY chưa được cấu hình trong Netlify Environment Variables." } })
    };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch(e) {
    return { statusCode: 400, headers: { "Content-Type": "application/json", ...corsHeaders }, body: JSON.stringify({ error: { message: "Invalid JSON" } }) };
  }

  // Gemini 2.5 Flash là primary — nhanh, thông minh, miễn phí
  // gemini-2.5-flash-lite là fallback nếu bị rate limit
  const models = body.tools
    ? ["gemini-2.5-flash", "gemini-2.0-flash"]      // tools (Google Search) — cần model mạnh
    : ["gemini-2.5-flash", "gemini-2.5-flash-lite"]; // chat thường — lite đủ dùng

  let lastError = null;

  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        }
      );

      const data = await response.json();

      if (response.status === 429) {
        lastError = data;
        continue; // thử model tiếp theo
      }

      if (!response.ok) {
        return {
          statusCode: response.status,
          headers: { "Content-Type": "application/json", ...corsHeaders },
          body: JSON.stringify(data)
        };
      }

      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
        body: JSON.stringify(data)
      };

    } catch (err) {
      lastError = { error: { message: err.message } };
      continue;
    }
  }

  return {
    statusCode: 429,
    headers: { "Content-Type": "application/json", ...corsHeaders },
    body: JSON.stringify({ error: { message: "API đang bận. Vui lòng chờ 30 giây rồi thử lại." } })
  };
};
