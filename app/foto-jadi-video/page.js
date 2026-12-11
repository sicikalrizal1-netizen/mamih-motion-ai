"use client";
import { useState } from "react";

export default function FotoJadiVideo() {
  const [photo, setPhoto] = useState(null);
  const [photoUrl, setPhotoUrl] = useState("");
  const [prompt, setPrompt] = useState("Orang ini tersenyum dan melambaikan tangan, gerakan natural");
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  function onPhoto(e) {
    const f = e.target.files[0];
    if (!f) return;
    setPhoto(f);
    setPhotoUrl(URL.createObjectURL(f));
  }

  async function handleGenerate() {
    if (!photo) return alert("Pilih foto dulu!");
    setLoading(true);
    setVideoUrl("");
    const fd = new FormData();
    fd.append("image", photo);
    fd.append("prompt", prompt);
    try {
      const res = await fetch("/api/generate", { method: "POST", body: fd });
      const data = await res.json();
      if (data.videoUrl) setVideoUrl(data.videoUrl);
      else alert(data.error || "Gagal, coba lagi");
    } catch (err) {
      alert("Error: " + err.message);
    }
    setLoading(false);
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20, fontFamily: "sans-serif" }}>
      <h1>📸 Foto Jadi Video</h1>
      <p>Upload foto, tulis gerakan, jadi video!</p>

      <h3>1. FOTO</h3>
      <input type="file" accept="image/*" onChange={onPhoto} />
      {photoUrl && <img src={photoUrl} style={{ width: "100%", borderRadius: 12, marginTop: 10 }} />}

      <h3>2. GERAKAN MAU APA?</h3>
      <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3} style={{ width: "100%", padding: 10, borderRadius: 8 }} />

      <br /><br />
      <button onClick={handleGenerate} style={{ padding: "15px 40px", fontSize: 18, background: "#ff0066", color: "white", border: "none", borderRadius: 10, cursor: "pointer" }}>
        {loading ? "Lagi Bikin... Tunggu ya..." : "BUAT VIDEO"}
      </button>

      {videoUrl && (
        <div style={{ marginTop: 20 }}>
          <h3>HASILNYA:</h3>
          <video src={videoUrl} controls autoPlay loop style={{ width: "100%", borderRadius: 12 }} />
          <a href={videoUrl} download style={{ display: "block", marginTop: 10, textAlign: "center" }}>Download Video</a>
        </div>
      )}
    </div>
  );
}