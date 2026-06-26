import {
  memo,
  useMemo,
  useState
} from "react";

import {
  plans,
  currencyRates,
  tariffs,
  currencySymbols
} from "../data/pricingMatrix";

const PricingCard = memo(
  ({
    plan,
    currency,
    annual
  }) => {
    const price = useMemo(() => {
      const rate =
        currencyRates[currency];

      const tariff =
        tariffs[currency];

      const discount =
        annual ? 0.8 : 1;

      return Math.round(
        plan.base *
          rate *
          tariff *
          discount
      );
    }, [currency, annual, plan]);

    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-200 hover:-translate-y-1">
        <h3 className="text-2xl font-bold">
          {plan.name}
        </h3>

        <p className="mt-3 text-slate-400">
          {plan.description}
        </p>

        <div className="mt-8">
          <span className="text-5xl font-bold font-mono">
            {
              currencySymbols[
                currency
              ]
            }
            {price}
          </span>

          <span className="ml-2 text-slate-400">
            /month
          </span>
        </div>

        <ul className="mt-8 space-y-3 text-sm text-slate-300">
          <li>✓ AI Agents</li>
          <li>✓ Automation Flows</li>
          <li>✓ Analytics</li>
          <li>✓ API Access</li>
        </ul>

        <button className="mt-8 w-full rounded-full bg-[#FFC801] px-4 py-3 font-semibold text-black">
          Get Started
        </button>
      </div>
    );
  }
);

export default function Pricing() {
  const [currency, setCurrency] =
    useState("USD");

  const [annual, setAnnual] =
    useState(false);

  return (
    <section
      id="pricing"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      <div className="text-center">
        <span className="text-sm text-[#FFC801]">
          Flexible Pricing
        </span>

        <h2 className="mt-4 font-mono text-4xl font-bold md:text-5xl">
          Choose Your Plan
        </h2>
      </div>

      <div className="mt-12 flex flex-col items-center gap-6 md:flex-row md:justify-center">
        <div className="flex rounded-full border border-white/10 bg-white/5 p-1">
          <button
            onClick={() =>
              setAnnual(false)
            }
            className={`rounded-full px-6 py-2 ${
              !annual
                ? "bg-[#FFC801] text-black"
                : ""
            }`}
          >
            Monthly
          </button>

          <button
            onClick={() =>
              setAnnual(true)
            }
            className={`rounded-full px-6 py-2 ${
              annual
                ? "bg-[#FFC801] text-black"
                : ""
            }`}
          >
            Annual
          </button>
        </div>

        <select
          value={currency}
          onChange={(e) =>
            setCurrency(
              e.target.value
            )
          }
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
        >
          <option value="USD">
            USD ($)
          </option>

          <option value="INR">
            INR (₹)
          </option>

          <option value="EUR">
            EUR (€)
          </option>
        </select>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard
            key={plan.id}
            plan={plan}
            currency={currency}
            annual={annual}
          />
        ))}
      </div>
    </section>
  );
}