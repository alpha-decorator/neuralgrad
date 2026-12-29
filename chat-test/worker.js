// The model runs here, away from the page, so that the lesson stays smooth while it answers.
import { WebWorkerMLCEngineHandler } from "https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/lib/index.js";
const handler = new WebWorkerMLCEngineHandler();
onmessage = (e) => handler.onmessage(e);
