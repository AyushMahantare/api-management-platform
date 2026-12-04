import { useState } from "react";
import {
  CreditCard,
  Check,
  Zap,
  Crown,
  Building2,
  Receipt,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const plans = [
  {
    name: "Free",
    price: 0,
    description: "Perfect for getting started.",
    icon: Zap,
    features: [
      "3 API projects",
      "1,000 API requests/month",
      "Basic analytics",
      "API key management",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: 499,
    description: "For developers building at scale.",
    icon: Crown,
    popular: true,
    features: [
      "Unlimited API projects",
      "100,000 API requests/month",
      "Advanced analytics",
      "Advanced rate limiting",
      "Priority support",
      "Detailed API logs",
    ],
  },
  {
    name: "Enterprise",
    price: 1999,
    description: "For teams and growing businesses.",
    icon: Building2,
    features: [
      "Unlimited API projects",
      "Unlimited API requests",
      "Custom rate limits",
      "Advanced security",
      "Dedicated support",
      "Team management",
    ],
  },
];

export default function BillingPage() {
  const [currentPlan, setCurrentPlan] = useState(() => {
    return localStorage.getItem("apipilot-current-plan") || "Free";
  });

  const [selectedPlan, setSelectedPlan] = useState(null);

  const handlePlanChange = () => {
    if (!selectedPlan) return;

    localStorage.setItem("apipilot-current-plan", selectedPlan);
    setCurrentPlan(selectedPlan);
    setSelectedPlan(null);
  };

  const activePlan = plans.find((plan) => plan.name === currentPlan);

  return (
    <div className="space-y-8 text-white">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-purple-400">
          <CreditCard size={17} />
          Subscription Management
        </div>

        <h1 className="text-2xl font-bold sm:text-3xl">Billing & Plans</h1>

        <p className="mt-2 text-sm text-[#9693A5]">
          Manage your subscription and explore plans for your APIs.
        </p>
      </div>

      {/* Current Subscription */}
      <section className="relative overflow-hidden rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-900/40 to-[#15121F] p-6 sm:p-8">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm text-purple-300">
              <Sparkles size={17} />
              Current Subscription
            </div>

            <h2 className="mt-3 text-3xl font-bold">{currentPlan} Plan</h2>

            <p className="mt-2 text-sm text-gray-400">
              {activePlan?.description}
            </p>

            <span className="mt-4 inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              Active Subscription
            </span>
          </div>

          <div>
            <p className="text-sm text-gray-400">Monthly price</p>

            <p className="mt-1 text-4xl font-bold">
              ₹{activePlan?.price}
              <span className="text-sm font-normal text-gray-400">/month</span>
            </p>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-semibold">Choose Your Plan</h2>

          <p className="mt-1 text-sm text-gray-400">
            Select a subscription that fits your development needs.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isCurrent = currentPlan === plan.name;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-6 transition ${
                  plan.popular
                    ? "border-purple-500 bg-purple-500/5"
                    : "border-[#29213A] bg-[#15121F]"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold">
                    Most Popular
                  </span>
                )}

                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-purple-500/10 p-3">
                    <Icon className="text-purple-400" size={22} />
                  </div>

                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                </div>

                <p className="mt-4 text-sm text-gray-400">{plan.description}</p>

                <div className="my-6">
                  <span className="text-3xl font-bold">₹{plan.price}</span>

                  <span className="text-sm text-gray-400">/month</span>
                </div>

                <div className="mb-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2 text-sm text-gray-300"
                    >
                      <Check
                        size={17}
                        className="mt-0.5 shrink-0 text-emerald-400"
                      />
                      {feature}
                    </div>
                  ))}
                </div>

                <button
                  disabled={isCurrent}
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isCurrent
                      ? "cursor-not-allowed border border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                      : plan.popular
                        ? "bg-purple-600 text-white hover:bg-purple-500"
                        : "border border-[#393047] bg-[#0D0B14] hover:border-purple-500"
                  }`}
                >
                  {isCurrent ? (
                    <>
                      <Check size={17} />
                      Current Plan
                    </>
                  ) : (
                    <>
                      Choose {plan.name}
                      <ArrowUpRight size={16} />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Billing History */}
      <section className="rounded-2xl border border-[#29213A] bg-[#15121F] p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/10 p-3">
            <Receipt className="text-purple-400" size={21} />
          </div>

          <div>
            <h2 className="font-semibold">Billing History</h2>
            <p className="text-xs text-gray-500">
              View your previous subscription transactions.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-dashed border-[#393047] p-8 text-center">
          <Receipt size={30} className="mx-auto text-gray-500" />

          <p className="mt-3 text-sm font-medium text-gray-300">
            No billing history yet
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Your transactions will appear here once billing is enabled.
          </p>
        </div>
      </section>

      {/* Plan Confirmation Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-[#393047] bg-[#15121F] p-6">
            <h2 className="text-lg font-semibold">Confirm Plan Change</h2>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              Are you sure you want to switch from{" "}
              <span className="font-semibold text-white">{currentPlan}</span> to{" "}
              <span className="font-semibold text-purple-400">
                {selectedPlan}
              </span>
              ?
            </p>

            <p className="mt-3 text-xs text-yellow-400">
              Demo mode: No real payment will be processed.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setSelectedPlan(null)}
                className="flex-1 rounded-xl border border-[#393047] px-4 py-3 text-sm text-gray-300 hover:bg-white/5"
              >
                Cancel
              </button>

              <button
                onClick={handlePlanChange}
                className="flex-1 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-500"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
