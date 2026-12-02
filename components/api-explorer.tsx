"use client";

import { FormEvent, useState } from "react";

export function ApiExplorer() {
  const [resource, setResource] = useState("api/fruit/grape");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function requestApi(requestedResource = resource) {
    const path = requestedResource.trim().replace(/^\/?api\//, "");
    if (!path) return;

    setLoading(true);
    setError("");
    try {
      const apiResponse = await fetch(`/api/fruityvice/${path}`);
      const data = await apiResponse.json();
      if (!apiResponse.ok) throw new Error(data.message ?? "Unable to load data.");
      setResponse(JSON.stringify(data, null, 2));
    } catch (requestError) {
      setResponse("");
      setError(requestError instanceof Error ? requestError.message : "Unable to load data.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    requestApi();
  }

  return (
    <section id="api-explorer" className="min-h-screen scroll-mt-8 bg-white px-6 py-20 text-stone-900 md:px-10 md:py-32">
      <form onSubmit={handleSubmit} className="mx-auto max-w-5xl">
        <div className="grid gap-4 md:grid-cols-[189px_1fr]">
          <label className="text-lg font-light">Method
            <select defaultValue="GET" className="mt-4 block h-16 w-full border border-stone-300 bg-white px-5 text-xl font-light outline-none"><option>GET</option></select>
          </label>
          <label className="text-lg font-light">Resource
            <input value={resource} onChange={(event) => setResource(event.target.value)} className="mt-4 block h-16 w-full border border-stone-300 bg-white px-5 text-xl font-light outline-none" aria-label="API resource" />
          </label>
        </div>
        <p className="mt-12 text-lg font-light">Response</p>
        <textarea value={loading ? "Loading…" : error || response} readOnly className="mt-4 h-80 w-full resize-none border border-stone-300 bg-white p-6 font-mono text-sm leading-7 outline-none md:h-[500px]" aria-label="API response" />
      </form>

    </section>
  );
}
