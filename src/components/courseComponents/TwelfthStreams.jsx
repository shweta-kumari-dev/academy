// src/components/TwelfthStreams.jsx
// ─────────────────────────────────────────────────────────────────────────────
// 12TH STREAMS — Container section that renders Science, Commerce & Arts.
//   Uses the reusable <StreamSection /> for each stream.
// Usage: <TwelfthStreams />
// ─────────────────────────────────────────────────────────────────────────────

import { streams } from "./data";
import StreamSection from "./StreamSection";

export default function TwelfthStreams() {
  return (
    <section className="px-6 md:px-24 py-24 space-y-0">
      {streams.map((stream) => (
        <StreamSection key={stream.id} stream={stream} />
      ))}
    </section>
  );
}
