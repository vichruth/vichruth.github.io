import assert from "node:assert/strict";
import { tagCosineSimilarity, sharedTags } from "../src/utils/cosine.ts";
import { computeReadoutPercent } from "../src/modules/silent-failure.ts";

// Project Re-ID tag cosine similarity checks
assert.equal(tagCosineSimilarity(["vit", "pytorch"], ["vit", "pytorch"]).toFixed(2), "1.00");
assert.equal(tagCosineSimilarity(["c", "compiler"], ["llm", "fastapi"]).toFixed(2), "0.00");
assert.equal(
  tagCosineSimilarity(
    ["vit", "quantization", "pytorch", "onnx"],
    ["vit", "clip", "search", "offline", "pytorch", "quantization"]
  ).toFixed(2),
  "0.61"
);
assert.equal(tagCosineSimilarity([], ["vit"]), 0);
assert.deepEqual(sharedTags(["vit", "onnx"], ["ONNX", "edge", "vit"]), ["ONNX", "vit"]);

// Silent Failure debugger invariant: strictly 0.3% until all 3 bugs fixed
assert.equal(computeReadoutPercent(new Set()), 0.3);
assert.equal(computeReadoutPercent(new Set(["bnneck"])), 0.3);
assert.equal(computeReadoutPercent(new Set(["bnneck", "shape"])), 0.3);
assert.equal(computeReadoutPercent(new Set(["bnneck", "shape", "loss"])), 92);

console.log("ALL PRECISION CHECKS PASSED (cosine + silent-failure invariants)");
