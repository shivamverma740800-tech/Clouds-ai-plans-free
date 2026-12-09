// Plan data: all plans are free.
const PLANS = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    yearly: 0,
    tagline: "Get started at no cost",
    features: ["Basic access", "Limited daily usage", "Community support"],
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 0,
    yearly: 0,
    tagline: "For regular users",
    features: ["Higher usage limits", "Priority access", "Email support"],
  },
  {
    id: "ultra",
    name: "Ultra",
    monthly: 0,
    yearly: 0,
    tagline: "Maximum power",
    featured: true,
    features: [
      "Highest usage limits",
      "Early access to new features",
      "Priority support",
    ],
  },
];

let billing = "monthly";

function price(plan) {
  const amount = plan[billing];
  if (amount === 0) return "$0";
  return "$" + amount + (billing === "monthly" ? "/mo" : "/yr");
}

function render() {
  const root = document.getElementById("plans");
  root.innerHTML = PLANS.map(
    (p) => `
    <article class="card ${p.featured ? "featured" : ""}">
      ${p.featured ? '<span class="badge">Best value</span>' : ""}
      <h2>${p.name}</h2>
      <p class="tagline">${p.tagline}</p>
      <p class="price">${price(p)}</p>
      <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
      <button data-plan="${p.id}">Choose ${p.name}</button>
    </article>`
  ).join("");

  root.querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => alert("Selected plan: " + b.dataset.plan))
  );
}

document.querySelectorAll("[data-billing]").forEach((b) =>
  b.addEventListener("click", () => {
    billing = b.dataset.billing;
    document
      .querySelectorAll("[data-billing]")
      .forEach((x) => x.classList.toggle("active", x === b));
    render();
  })
);

render();
