"use client";

/** Last resort boundary: renders without the app shell, so it keeps its own minimal markup. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#F8F8F1", color: "#202A23", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0 }}>
        <div style={{ textAlign: "center", padding: 24 }}>
          <h1 style={{ fontSize: 28 }}>Something went wrong · कुछ गड़बड़ हो गई</h1>
          <p style={{ color: "#59655C" }}>Please try again. · कृपया फिर से कोशिश करें।</p>
          <button onClick={reset} style={{ marginTop: 16, background: "#174D35", color: "#fff", border: 0, borderRadius: 999, padding: "10px 20px", fontSize: 16, cursor: "pointer" }}>
            Try again · फिर से कोशिश करें
          </button>
        </div>
      </body>
    </html>
  );
}
