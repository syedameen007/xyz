export default function Avatar({ speaking }) {
  return (
    <div>
      <img
        src="/avatar.png"
        alt="AI Avatar"
        style={{ border: speaking ? "3px solid green" : "none" }}
      />
      {speaking && <p>AI is speaking...</p>}
    </div>
  );
}
