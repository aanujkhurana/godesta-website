const modules = {
  control: {
    kicker: "Fleet control",
    metric: "98.6% location confidence",
    title: "A live operating picture of every vehicle.",
    copy: "Monitor GPS location, driver status, asset availability, job progress, and route exceptions from one transport control surface."
  },
  workflow: {
    kicker: "Job workflows",
    metric: "4.2 hrs admin saved per dispatcher",
    title: "From allocation to proof without the manual chase.",
    copy: "Give teams and drivers structured workflows for dispatch, job updates, proof of delivery, documents, and exception handling."
  },
  finance: {
    kicker: "Commercial layer",
    metric: "Revenue leakage visible earlier",
    title: "Connect completed work to billing and pay runs.",
    copy: "Turn operational data into cleaner invoices, subcontractor payments, job profitability reporting, and management insight."
  },
  visibility: {
    kicker: "Client visibility",
    metric: "Fewer status calls",
    title: "Give customers a real-time view of their freight.",
    copy: "Create client dashboards, delivery alerts, integration pathways, and service reporting from the same operational source of truth."
  }
};

const buttons = document.querySelectorAll(".module-button");
const kicker = document.querySelector("#panel-kicker");
const metric = document.querySelector("#panel-metric");
const title = document.querySelector("#panel-title");
const copy = document.querySelector("#panel-copy");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const module = modules[button.dataset.module];

    buttons.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-selected", "false");
    });

    button.classList.add("is-active");
    button.setAttribute("aria-selected", "true");
    kicker.textContent = module.kicker;
    metric.textContent = module.metric;
    title.textContent = module.title;
    copy.textContent = module.copy;
  });
});

const header = document.querySelector("[data-elevate]");

window.addEventListener("scroll", () => {
  header.style.background = window.scrollY > 24
    ? "rgba(21, 25, 29, 0.88)"
    : "rgba(21, 25, 29, 0.72)";
});
