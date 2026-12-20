
"use client";

import { useState } from "react";

export default function Home() {
  const [workload, setWorkload] = useState({
    appType: "",
    users: "",
    storage: "",
    transfer: "",
    traffic: "",
  });

  const [recommendation, setRecommendation] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setWorkload({
      ...workload,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const users = Number(workload.users);
    const storage = Number(workload.storage);
    const transfer = Number(workload.transfer);

    let serviceModel;
    let reason;

    // Service model recommendation
    if (workload.appType === "E-commerce" ||
        workload.appType === "Web Application") {
      serviceModel = "PaaS";
      reason = "PaaS simplifies application development and deployment.";
    } else if (workload.appType === "Data Analytics") {
      serviceModel = "IaaS";
      reason = "IaaS provides more control over computing and storage resources.";
    } else {
      serviceModel = "SaaS";
      reason = "SaaS is suitable when users mainly need ready-to-use software.";
    }

    // Deployment model recommendation
    let deploymentModel;

    if (users > 10000 || storage > 5000 || workload.traffic === "High") {
      deploymentModel = "Hybrid Cloud";
    } else {
      deploymentModel = "Public Cloud";
    }

    // Workload summary
    setRecommendation({
      serviceModel,
      deploymentModel,
      reason,
      users,
      storage,
      transfer,
      traffic: workload.traffic,
    });
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <nav className="flex justify-between border-b border-slate-800 px-8 py-5">
        <h1 className="text-2xl font-bold text-cyan-400">
          CloudWise
        </h1>
        <span className="text-slate-300">Cloud Advisor</span>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-12">

        <h2 className="mb-3 text-4xl font-bold">
          Cloud Recommendation Engine
        </h2>

        <p className="mb-8 text-slate-400">
          Enter your workload details to get a cloud recommendation.
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid gap-6 rounded-xl border border-slate-700 bg-slate-900 p-8 md:grid-cols-2"
        >

          <div>
            <label className="mb-2 block">Application Type</label>
            <select
              name="appType"
              value={workload.appType}
              onChange={handleChange}
              required
              className="w-full rounded-lg bg-slate-800 p-3"
            >
              <option value="">Select application</option>
              <option>Web Application</option>
              <option>Mobile Application</option>
              <option>Data Analytics</option>
              <option>E-commerce</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block">Number of Users</label>
            <input
              name="users"
              type="number"
              min="1"
              value={workload.users}
              onChange={handleChange}
              required
              placeholder="Example: 1000"
              className="w-full rounded-lg bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">Storage (GB)</label>
            <input
              name="storage"
              type="number"
              min="1"
              value={workload.storage}
              onChange={handleChange}
              required
              placeholder="Example: 500"
              className="w-full rounded-lg bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">Monthly Data Transfer (GB)</label>
            <input
              name="transfer"
              type="number"
              min="0"
              value={workload.transfer}
              onChange={handleChange}
              required
              placeholder="Example: 200"
              className="w-full rounded-lg bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">Traffic Level</label>
            <select
              name="traffic"
              value={workload.traffic}
              onChange={handleChange}
              required
              className="w-full rounded-lg bg-slate-800 p-3"
            >
              <option value="">Select traffic</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-lg bg-cyan-500 p-3 font-bold text-slate-950 hover:bg-cyan-400"
            >
              Get Recommendation
            </button>
          </div>

        </form>

        {recommendation && (
          <section className="mt-10 rounded-xl border border-cyan-700 bg-slate-900 p-8">

            <h2 className="mb-6 text-2xl font-bold text-cyan-400">
              Your Cloud Recommendation
            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              <div className="rounded-lg bg-slate-800 p-6">
                <p className="text-slate-400">Recommended Service Model</p>
                <h3 className="mt-3 text-3xl font-bold text-green-400">
                  {recommendation.serviceModel}
                </h3>
              </div>

              <div className="rounded-lg bg-slate-800 p-6">
                <p className="text-slate-400">Deployment Model</p>
                <h3 className="mt-3 text-3xl font-bold text-purple-400">
                  {recommendation.deploymentModel}
                </h3>
              </div>

            </div>

            <div className="mt-6">
              <h3 className="mb-2 text-xl font-semibold">
                Why this recommendation?
              </h3>
              <p className="text-slate-300">
                {recommendation.reason}
              </p>
            </div>

            <div className="mt-6 rounded-lg bg-slate-800 p-5">
              <h3 className="mb-3 font-semibold">Workload Summary</h3>
              <p>Users: {recommendation.users}</p>
              <p>Storage: {recommendation.storage} GB</p>
              <p>Monthly Transfer: {recommendation.transfer} GB</p>
              <p>Traffic: {recommendation.traffic}</p>
            </div>

          </section>
        )}

      </main>
    </div>
  );
}
