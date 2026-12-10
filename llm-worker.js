// Runs the offline brain off the main thread so the interface never freezes while it thinks.
import {WebWorkerMLCEngineHandler} from 'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.88/+esm';
const handler=new WebWorkerMLCEngineHandler();
self.onmessage=m=>handler.onmessage(m);
