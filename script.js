const flowStates = {
  request: {
    label: "Transport request",
    metric: "12 min to allocation",
    title: "A customer request enters the network.",
    copy: "Job details, required equipment, delivery windows, customer rules, and compliance context are captured before the work reaches dispatch.",
    manifest: "SYD - BNE / 14 pallets / ambient"
  },
  dispatch: {
    label: "Dispatch control",
    metric: "42 assets available",
    title: "The right vehicle, driver, and subcontractor are matched.",
    copy: "Availability, location, driver status, operating constraints, and route pressure inform the allocation before freight starts moving.",
    manifest: "Prime mover 18 / Driver cleared / Dock 6"
  },
  proof: {
    label: "Proof capture",
    metric: "96% POD same day",
    title: "The delivery record is created as work happens.",
    copy: "Driver updates, GPS events, photos, signatures, timestamps, and compliance checks attach to the job without a back-office chase.",
    manifest: "POD received / timestamped / customer visible"
  },
  settle: {
    label: "Commercial close",
    metric: "97% invoice ready",
    title: "Completed freight becomes financial truth.",
    copy: "The same operational record feeds invoices, subcontractor payments, customer performance, and margin reporting.",
    manifest: "Invoice queued / carrier payable matched"
  }
};

const flowButtons = document.querySelectorAll(".flow-step");
const flowLabel = document.querySelector("#flow-label");
const flowMetric = document.querySelector("#flow-metric");
const flowTitle = document.querySelector("#flow-title");
const flowCopy = document.querySelector("#flow-copy");
const flowManifest = document.querySelector("#flow-manifest");

flowButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const state = flowStates[button.dataset.flow];

    flowButtons.forEach((item) => {
      item.classList.remove("is-active");
    });

    button.classList.add("is-active");
    flowLabel.textContent = state.label;
    flowMetric.textContent = state.metric;
    flowTitle.textContent = state.title;
    flowCopy.textContent = state.copy;
    flowManifest.textContent = state.manifest;
  });
});

const header = document.querySelector("[data-elevate]");

window.addEventListener("scroll", () => {
  header.style.background = window.scrollY > 24
    ? "rgba(20, 24, 28, 0.94)"
    : "rgba(20, 24, 28, 0.82)";
});
