import {
  buildConversionEvent,
  parseAttribution,
  serializeEvent,
  TRACKED_PARAMETERS,
} from "./attribution.js";

const input = document.querySelector("#campaignUrl");
const inspectButton = document.querySelector("#inspectBtn");
const sampleButton = document.querySelector("#sampleBtn");
const conversionButton = document.querySelector("#conversionBtn");
const copyButton = document.querySelector("#copyBtn");
const downloadButton = document.querySelector("#downloadBtn");
const fields = document.querySelector("#attributionFields");
const issuesList = document.querySelector("#issuesList");
const unknownParams = document.querySelector("#unknownParams");
const inspectStatus = document.querySelector("#inspectStatus");
const eventStatus = document.querySelector("#eventStatus");
const eventPreview = document.querySelector("#eventPreview");

let currentAttribution = null;
let currentEventJson = "";

function setStatus(element, message, type = "") {
  element.textContent = message;
  element.className = `status ${type}`.trim();
}

function renderFields(attribution) {
  fields.replaceChildren();
  for (const parameter of TRACKED_PARAMETERS) {
    const wrapper = document.createElement("div");
    wrapper.className = "field";
    const term = document.createElement("dt");
    term.textContent = parameter;
    const value = document.createElement("dd");
    value.textContent = attribution[parameter] || "Not set";
    if (!attribution[parameter]) value.className = "empty";
    wrapper.append(term, value);
    fields.append(wrapper);
  }
}

function inspect() {
  const result = parseAttribution(input.value);
  currentAttribution = result.attribution;
  renderFields(result.attribution);

  issuesList.replaceChildren();
  for (const issue of result.issues) {
    const item = document.createElement("li");
    item.textContent = issue;
    issuesList.append(item);
  }

  unknownParams.textContent = result.unknownParameters.length
    ? `Other query keys (values ignored): ${result.unknownParameters.join(", ")}`
    : "";

  const blocking = result.issues.some((issue) =>
    issue.startsWith("Enter a landing-page") || issue.startsWith("That does not look"),
  );
  if (blocking) {
    setStatus(inspectStatus, result.issues[0], "error");
    conversionButton.disabled = true;
    copyButton.disabled = true;
    downloadButton.disabled = true;
    return;
  }

  setStatus(
    inspectStatus,
    result.valid
      ? "Inspection complete: required values are present and unambiguous."
      : `Inspection complete: ${result.issues.length} issue(s) need attention.`,
    result.valid ? "success" : "error",
  );
  conversionButton.disabled = false;
  copyButton.disabled = true;
  downloadButton.disabled = true;
  currentEventJson = "";
  eventPreview.textContent = "Generate an event to preview its JSON payload.";
  setStatus(eventStatus, "Ready to generate a local preview.");
}

inspectButton.addEventListener("click", inspect);

sampleButton.addEventListener("click", () => {
  input.value = "https://store.example/product?utm_source=instagram&utm_medium=paid_social&utm_campaign=summer_launch&utm_content=video_01&affiliate_id=partner_24&click_id=demo_click_001";
  setStatus(inspectStatus, "Sample URL loaded. Select Inspect URL to run the checks.");
});

conversionButton.addEventListener("click", () => {
  if (!currentAttribution) return;
  const event = buildConversionEvent(currentAttribution, {
    eventId: `demo-${crypto.randomUUID()}`,
    occurredAt: new Date().toISOString(),
  });
  currentEventJson = serializeEvent(event);
  eventPreview.textContent = currentEventJson;
  copyButton.disabled = false;
  downloadButton.disabled = false;
  setStatus(eventStatus, "Local event payload generated. Nothing was transmitted.", "success");
});

copyButton.addEventListener("click", async () => {
  if (!currentEventJson) return;
  try {
    await navigator.clipboard.writeText(currentEventJson);
    setStatus(eventStatus, "JSON copied to clipboard.", "success");
  } catch {
    setStatus(eventStatus, "Clipboard access was blocked. Select and copy the JSON manually.", "error");
  }
});

downloadButton.addEventListener("click", () => {
  if (!currentEventJson) return;
  const blob = new Blob([currentEventJson], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "demo-conversion-event.json";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  setStatus(eventStatus, "JSON downloaded locally.", "success");
});

renderFields(Object.fromEntries(TRACKED_PARAMETERS.map((key) => [key, ""])));
