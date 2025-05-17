import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Is the 'advisor' real?</h1>
      <p>Investment scammers use model photos. Check the face before you trust the pitch.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Genuine advisors can be verified through official registers.</small></p>
    </main>
  );
}
