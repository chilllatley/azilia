export default {
  async fetch(request) {
    const url = new URL(request.url);
    url.hostname = "curvy-enter-monolith-gate.base44.app";

    const newRequest = new Request(url.toString(), {
      method: request.method,
      headers: request.headers,
      body: request.body,
      redirect: "follow",
    });

    const response = await fetch(newRequest);

    const newResponse = new Response(response.body, response);
    newResponse.headers.set("X-Robots-Tag", "noindex");

    return newResponse;
  }
};
