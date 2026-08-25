import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Image checks in the review queue</h1>
      <p>Training notes for reviewers dealing with reused profile photos.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Follow your policy; a match is never grounds for action on its own.</small></p>
    </main>
  );
}
