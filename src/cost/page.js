import { useState } from "react";
import { CLOUD_CONFIG } from "../config";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


"use client";

import { useState } from "react";
import { CLOUD_CONFIG } from "../config";

export default function CostCalculator() {
  const [result, setResult] = useState(null);

  function calculateCost(event) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const users = Number(data.get("users"));
    const storage = Number(data.get("storage"));
    const transfer = Number(data.get("transfer"));
    const requests = Number(data.get("requests"));
    const size = data.get("size");

    const config = CLOUD_CONFIG;
    const vm = config.IaaS[size];

    const iaasInstances = Math.max(
      1,
      Math.ceil(
        requests /
        (vm.capacity * config.TARGET_UTILISATION)
      )
    );

    const paasInstances = Math.max(
      1,
      Math.ceil(
        requests /
        (config.PAAS.capacity * config.TARGET_UTILISATION)
      )
    );

    const storageCost = storage * config.STORAGE_PRICE;
    const transferCost = transfer * config.DATA_TRANSFER_PRICE;

    const iaasCompute =
      iaasInstances * vm.price * config.HOURS_PER_MONTH;

    const reservedCompute =
      iaasCompute * (1 - config.RESERVED_DISCOUNT);

    const paasCompute =
      paasInstances * config.PAAS.price * config.HOURS_PER_MONTH;

    const saasCompute = users * config.SAAS_PRICE_PER_USER;

    const onPremCompute =
      config.ON_PREMISE.serverPrice /
      config.ON_PREMISE.months +
      config.ON_PREMISE.monthlyUpkeep;

    const sharedCost = storageCost + transferCost;

    setResult([
      {
        name: "On-demand IaaS",
        compute: iaasCompute,
        storage: storageCost,
        transfer: transferCost,
        total: iaasCompute + sharedCost,
      },
      {
        name: "Reserved IaaS",
        compute: reservedCompute,
        storage: storageCost,
        transfer: transferCost,
        total: reservedCompute + sharedCost,
      },
      {
        name: "PaaS",
        compute: paasCompute,
        storage: storageCost,
        transfer: transferCost,
        total: paasCompute + sharedCost,
      },
      {
        name: "SaaS",
        compute: saasCompute,
        storage: storageCost,
        transfer: transferCost,
        total: saasCompute + sharedCost,
      },
      {
        name: "On-premise",
        compute: onPremCompute,
        storage: storageCost,
        transfer: transferCost,
        total: onPremCompute + sharedCost,
      },
    ]);
  }

  function money(value) {
    return "₹" + value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">

      <div className="mx-auto max-w-6xl">

        <a href="/" className="text-cyan-400">
          ← Back to CloudWise
        </a>

        <h1 className="mt-6 text-4xl font-bold">
          Cloud Cost Calculator
        </h1>

        <p className="mt-3 text-slate-400">
          Compare monthly costs using the ABES Cloud rate card.
        </p>

        <form
          onSubmit={calculateCost}
          className="mt-10 grid gap-6 rounded-xl border border-slate-700 bg-slate-900 p-8 md:grid-cols-2"
        >

          <div>
            <label className="mb-2 block">Number of Users</label>
            <input
              name="users"
              type="number"
              min="1"
              required
              defaultValue="1000"
              className="w-full rounded-lg bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">Peak Requests per Second</label>
            <input
              name="requests"
              type="number"
              min="1"
              required
              defaultValue="100"
              className="w-full rounded-lg bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">Storage (GB)</label>
            <input
              name="storage"
              type="number"
              min="0"
              required
              defaultValue="500"
              className="w-full rounded-lg bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">Monthly Data Out (GB)</label>
            <input
              name="transfer"
              type="number"
              min="0"
              required
              defaultValue="200"
              className="w-full rounded-lg bg-slate-800 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">IaaS VM Size</label>
            <select
              name="size"
              defaultValue="small"
              className="w-full rounded-lg bg-slate-800 p-3"
            >
              <option value="small">Small - 100 req/s</option>
              <option value="medium">Medium - 200 req/s</option>
              <option value="large">Large - 400 req/s</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-lg bg-cyan-500 p-3 font-bold text-slate-950 hover:bg-cyan-400"
            >
              Calculate Monthly Cost
            </button>
          </div>

        </form>

        {result && (
          <section className="mt-10 rounded-xl border border-slate-700 bg-slate-900 p-6">

            <h2 className="mb-6 text-2xl font-bold text-cyan-400">
              Monthly Cost Comparison
            </h2>

<div className="mb-10 rounded-xl bg-slate-800 p-5">

  <h3 className="mb-5 text-xl font-bold text-white">
    Monthly Cost Graph
  </h3>

  <ResponsiveContainer width="100%" height={350}>
    <BarChart
      data={result.map((item) => ({
        name: item.name,
        cost: item.total,
      }))}
    >
      <CartesianGrid strokeDasharray="3 3" stroke="#475569" />

      <XAxis
        dataKey="name"
        tick={{ fill: "#cbd5e1", fontSize: 11 }}
        angle={-15}
        textAnchor="end"
        interval={0}
        height={70}
      />

      <YAxis
        tickFormatter={(value) => `₹${value}`}
        tick={{ fill: "#cbd5e1" }}
      />

      <Tooltip
        formatter={(value) => [
          `₹${Number(value).toLocaleString("en-IN")}`,
          "Monthly Cost",
        ]}
      />

      <Bar dataKey="cost" fill="#06b6d4" radius={[6, 6, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>

</div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-cyan-400">
                  <tr>
                    <th className="p-3">Model</th>
                    <th className="p-3">Compute</th>
                    <th className="p-3">Storage</th>
                    <th className="p-3">Transfer</th>
                    <th className="p-3">Total</th>
                  </tr>
                </thead>

                <tbody>
                  {result.map((item) => (
                    <tr
                      key={item.name}
                      className="border-t border-slate-700"
                    >
                      <td className="p-3 font-semibold">
                        {item.name}
                      </td>
                      <td className="p-3">{money(item.compute)}</td>
                      <td className="p-3">{money(item.storage)}</td>
                      <td className="p-3">{money(item.transfer)}</td>
                      <td className="p-3 font-bold text-green-400">
                        {money(item.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-sm text-slate-400">
              Estimates use a 30-day month (720 hours).
              All prices are fictional ABES Cloud rates.
            </p>

          </section>
        )}

      </div>
    </main>
  );
}
