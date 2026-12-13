"use client";
import { useState } from "react";
const WA_LINK = "https://wa.me/6283836996494?text=Halo%20Mamih,%20mau%20order%20Motion%20AI!";
const TIKTOK_LINK = "https://tiktok.com/@tiyansalawasna";
const FB_LINK = "https://www.facebook.com/share/1bzqgaNSGG/";
export default function MamihMotionAI() 
{
  const [tab, setTab] = useState("utama"); const [saldo, setSaldo] = useState(0); const [email, setEmail] = useState("");
  function cekAkses() {
    if (!email.includes("@")) return alert("Isi Gmail yang bener ya!");
    alert("Selamat datang! Saldo kamu: " + saldo);
  }
  const [showTopUp, setShowTopUp] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [photoUrl, setPhotoUrl] = useState("");
  const [refVideo, setRefVideo] = useState(null);
  const [refVideoUrl, setRefVideoUrl] = useState("");
  const [prompt, setPrompt] = useState("Ikuti gerakan video referensi, natural");
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState(""); const [karakter, setKarakter] = useState("")
  const [produk, setProduk] = useState("");
  const [promptHasil, setPromptHasil] = useState("");
  const [catatan, setCatatan] = useState("");
  const [previewKarakter, setPreviewKarakter] = useState(null);
  const [previewProduk, setPreviewProduk] = useState(null)
  function onPhoto(e) {
    const f = e.target.files[0];
    if (!f) return;
    setPhoto(f); setPhotoUrl(URL.createObjectURL(f));
  }
  function onRefVideo(e) {
    const f = e.target.files[0];
    if (!f) return;
    setRefVideo(f); setRefVideoUrl(URL.createObjectURL(f));
  }
  async function generate() {
    if (saldo <= 0) return alert("Saldo habis! Top Up dulu ya!");
    setSaldo(saldo - 1);
    if (!photo) return alert("Upload foto dulu!");
    if (tab === "utama" && !refVideo) return alert("Upload video referensi dulu! Ini produk utamanya!");
    setLoading(true); setVideoUrl("");
    const fd = new FormData();
    fd.append("image", photo);
    if (refVideo) fd.append("referenceVideo", refVideo);
    fd.append("prompt", prompt);
    try {
      const res = await fetch("/api/generate", { method: "POST", body: fd });
      const data = await res.json();
      if (data.videoUrl) setVideoUrl(data.videoUrl);
      else alert(data.error || "Coba lagi");
    } catch (err) { alert(err.message); }
    setLoading(false);
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 16, background: "linear-gradient(180deg, #1a0b2e 0%, #2d1b4e 40%, #4c1d95 100%)",color: "white", fontFamily: "sans-serif" }}>
      <div style={{ background: "2d1b4e", borderRadius: 16, padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
        <div>
          <div style={{ fontSize: 12, color: "white" }}>SALDO KUOTA KAMU</div>
          <div style={{ fontSize: 22, fontWeight: "bold" }}>{saldo} Video</div>
        </div>
        <button onClick={() => setShowTopUp(true)} style={{ background: "#e11d48", color: "white", padding: "10px 16px", borderRadius: 10, fontWeight: "bold", border: "none" }}>+ Top Up</button>
      </div>
      <div style={{textAlign:"center", background:"white", color:"black", borderRadius:16, padding:12, marginBottom:12}}>
<div style={{background:"#ff2d55", color:"white", display:"inline-block", padding:"4px 12px", borderRadius:20, fontWeight:"bold", fontSize:12}}>VIDEO GENERATOR</div>
<img src="/mamih.jpg" style={{width:"100%", maxWidth:280, borderRadius:12, margin:"10px auto", display:"block"}} />
<h1 style={{margin:"4px 0", fontSize:26}}>MAMIH MOTION AI</h1>
<div style={{fontSize:12, letterSpacing:2}}>Create • Generate • Inspire</div>
<div style={{textAlign:"left", background:"#ffeef2", padding:10, borderRadius:12, marginTop:10, fontSize:13}}>
<b>FEATURES</b><br/>✅ Motion Control<br/>✅ Foto to Video<br/>✅ UGC Otomatis<br/>✅ Prompt Otomatis
</div>
</div>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 12 }}>
        <a href={WA_LINK} target="_blank" style={{ background: "#25D366", color: "white", padding: "8px 14px", borderRadius: 20, textDecoration: "none", fontWeight: "bold" }}>💬 WhatsApp</a>
        <a href={TIKTOK_LINK} target="_blank" style={{ background: "#000", color: "white", padding: "8px 14px", borderRadius: 20, textDecoration: "none", fontWeight: "bold" }}>🎵 TikTok</a>
        <a href={FB_LINK} target="_blank" style={{ background: "#1877F2", color: "white", padding: "8px 14px", borderRadius: 20, textDecoration: "none", fontWeight: "bold" }}>📘 Facebook</a>
      </div>
      <p style={{ textAlign: "center", color: "white" }}>1 Aplikasi, Udah Kumplit Semua</p>
      <div style={{ textAlign: "center", margin: "14px 0 4px", fontWeight: "bold", fontSize: 16 }}>🔑 BELI AKSES APLIKASINYA, BIKIN SENDIRI!</div>
      <p style={{ textAlign: "center", fontSize: 13, color: "white", margin: "0 0 10px" }}>Kasih Gmail kamu lewat WA, Mamih aktifin. Kalau kuota habis, otomatis ke-lock.</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", margin: "12px 0", flexWrap: "wrap" }}>
        <div style={{ background: "2d1b4e", borderRadius: 16, padding: 12, textAlign: "center", flex: 1, minWidth: 140, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
          <div style={{ fontWeight: "bold" }}>PAKET HEMAT</div>
          <div style={{ fontSize: 22, fontWeight: "bold", color: "#e11d48" }}>Rp 65.000</div>
          <a href={WA_LINK} target="_blank" style={{ display: "block", background: "#25D366", color: "white", padding: "8px", borderRadius: 10, textDecoration: "none", fontWeight: "bold", marginTop: 8 }}>Beli Akses</a>
        </div>
        <div style={{ background: "2d1b4e", borderRadius: 16, padding: 12, textAlign: "center", flex: 1, minWidth: 140, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
          <div style={{ fontWeight: "bold" }}>PAKET LARIS</div>
          <div style={{ fontSize: 22, fontWeight: "bold", color: "#e11d48" }}>Rp 95.000</div>
          <a href={WA_LINK} target="_blank" style={{ display: "block", background: "#25D366", color: "white", padding: "8px", borderRadius: 10, textDecoration: "none", fontWeight: "bold", marginTop: 8 }}>Beli Akses</a>
        </div>
        <div style={{ background: "#2d1b4e", border: "2px solid #e11d48", borderRadius: 16, padding: 12, textAlign: "center", flex: 1, minWidth: 160, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
          <div style={{ fontWeight: "bold" }}>⭐ PAKET SULTAN</div>
          <div style={{ fontSize: 22, fontWeight: "bold", color: "#e11d48" }}>Rp 150.000</div>
          <a href={WA_LINK} target="_blank" style={{ display: "block", background: "#e11d48", color: "white", padding: "8px", borderRadius: 10, textDecoration: "none", fontWeight: "bold", marginTop: 8 }}>Beli Akses Sultan</a>
        </div>
      </div>
      <p style={{ textAlign: "center", fontSize: 11, color: "white" }}>* Harga bisa berubah sewaktu-waktu</p>
      <div style={{ background: "#2d1b4e", border: "2px dashed #f59e0b", borderRadius: 16, padding: 14, textAlign: "center", margin: "10px 0" }}>
        <div style={{ fontWeight: "bold", fontSize: 16 }}>🔒 LOGIN DULU PAKAI GMAIL</div>
        <div style={{ fontSize: 13, color: "white", margin: "6px 0" }}>Beli dulu paketnya, kasih Gmail ke Mamih lewat WA, baru bisa pakai.</div>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan Gmail kamu..." style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #ddd", marginBottom: 8 }} />
        <button onClick={cekAkses} style={{ background: "#111", color: "white", padding: "10px 16px", borderRadius: 10 }}>Cek Akses Saya</button>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <button onClick={() => setTab("utama")} style={{ flex: 1, padding: 12, borderRadius: 10, border: "none", background: tab === "utama" ? "#ff0066" : "#eee", color: tab === "utama" ? "white" : "black", fontWeight: "bold" }}>🔥 PRODUK UTAMA<br />Foto Ikutin Video</button>
          <button onClick={() => setTab("biasa")} style={{ flex: 1, padding: 12, borderRadius: 10, border: "none", background: tab === "biasa" ? "#7c3aed" : "#eee", color: tab === "biasa" ? "white" : "black" }}>📸 Foto Jadi Video</button>
        </div>

        <h3>1. FOTO KAMU</h3>
        <input type="file" accept="image/*" onChange={onPhoto} />
        {photoUrl && <img src={photoUrl} style={{ width: "100%", borderRadius: 12, marginTop: 8 }} />}
        {photoUrl && <button onClick={() => { setPhoto(null); setPhotoUrl(null); }}>❌ karakte / Ganti Foto</button>}


        {tab === "utama" && (<>
          <h3>2. VIDEO REFERENSI (Gerakannya Diikutin)</h3>
          <input type="file" accept="video/*" onChange={onRefVideo} />
          {refVideoUrl && <video src={refVideoUrl} controls style={{ width: "100%", borderRadius: 12, marginTop: 8 }} />}
        </>)}

        <h3>{tab === "utama" ? "3. CATATAN" : "2. GERAKAN MAU APA?"}</h3>
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3} style={{ width: "100%", padding: 10, borderRadius: 8 }} />

        <button onClick={generate} disabled={saldo <= 0} style={{ width: "100%", marginTop: 12, padding: 16, fontSize: 18, background: "#ff0066", color: "white", border: "none", borderRadius: 12 }}>
          {loading ? "Lagi Bikin... Tunggu..." : "BUAT VIDEO"}
        </button>
        <div style={{ marginTop: "20px", border: "2px solid #a855f7", padding: "16px", borderRadius: "15px", background: "#fdf4ff" }}>
          <h3>✨ PROMPT OTOMATIS - AI NILAI DULU</h3>
          <p>Bebas isi karakter & produk apa aja!</p>
          <label>📸 FOTO KARAKTER - Upload Foto Karakter</label>
          <input type="file" accept="image/*" onChange={(e) => setKarakter(e.target.files[0] ? e.target.files[0] : "")} style={{ width: "100%", padding: "10px", margin: "5px 0 12px", background: "2d1b4e", borderRadius: "8px" }} />{karakter && (<div>
            <img src={URL.createObjectURL(karakter)} width="120" />
            <br />
            <button onClick={() => setKarakter(null)} style={{ background: "red", color: "white", padding: "5px 10px", borderRadius: "8px", border: "none", cursor: "pointer" }}>❌ Hapus Karakter</button>
          </div>)}
          <label>📦 FOTO PRODUK - Upload Foto Produk</label>
          <input type="file" accept="image/*" onChange={(e) => setProduk(e.target.files[0] ? e.target.files[0] : "")} style={{ width: "100%", padding: "10px", margin: "5px 0 12px", background: "2d1b4e", borderRadius: "8px" }} />{produk && (<div>
            <img src={URL.createObjectURL(produk)} width="120" />
            <br />
            <button onClick={() => setProduk(null)} style={{ background: "red", color: "white", padding: "5px 10px", borderRadius: "8px", border: "none", cursor: "pointer" }}>❌ Hapus Produk</button>
          </div>)}
          <button onClick={() => setPromptHasil("Buatkan video dari foto ini. Pertahankan wajah dan pakaian asli dari foto: " + (karakter ? "foto karakter yang diupload" : "sesuai foto") + ". Produk yang ditampilkan: " + (produk ? "foto produk yang diupload" : "sesuai foto") + ". Produk harus terlihat jelas, dipegang natural. Ikuti gerakan video referensi, halus dan realistis. " + (catatan ? "Catatan: " + catatan : ""))} style={{ width: "100%", padding: "12px", background: "#a855f7", color: "white", border: "none", borderRadius: "10px", fontWeight: "bold", cursor: "pointer" }}>✨ BUAT PROMPT OTOMATIS</button>
          {promptHasil && (<div style={{ marginTop: "12px", background: "2d1b4e", padding: "12px", borderRadius: "10px" }}><b>HASIL PROMPT AI:</b><p>{promptHasil}</p><button onClick={() => navigator.clipboard.writeText(promptHasil)} style={{ padding: "8px 15px", background: "#22c55e", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>📋 COPY PROMPT</button></div>)}
        </div>

        {videoUrl && (
          <div style={{ marginTop: 16 }}>
            <h3>HASILNYA:</h3>
            <video src={videoUrl} controls autoPlay loop style={{ width: "100%", borderRadius: 12 }} />
          </div>
        )}
      </div>
      {showTopUp && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 99, padding: 16 }}>
          <div style={{ background: "2d1b4e", borderRadius: 20, padding: 16, width: "100%", maxWidth: 360, textAlign: "center" }}>
            <div style={{ fontWeight: "bold", fontSize: 18 }}>💰 TOP UP KUOTA</div>
            <p style={{ fontSize: 13, color: "white" }}>Pilih paket,  Transfer BRI / BCA, lalu konfirmasi via WA!</p>
            <div onClick={() => { window.open(WA_LINK, "_blank"); setShowTopUp(false); }} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12, marginBottom: 8, cursor: "pointer" }}>
              <div style={{ fontWeight: "bold" }}>PAKET HEMAT - Rp 65.000</div>

              <div style={{ fontSize: 11, color: "#e11d48" }}>Sudah Transfer, Konfirmasi WA</div>
            </div>
            <div onClick={() => { window.open(WA_LINK, "_blank"); setShowTopUp(false); }} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12, marginBottom: 8, cursor: "pointer" }}>
              <div style={{ fontWeight: "bold" }}>PAKET LARIS - Rp 95.000</div>
              <div style={{ fontSize: 11, color: "#e11d48" }}>Sudah Transfer, Konfirmasi WA</div>
            </div>
                       <div onClick={() => { window.open(WA_LINK, "_blank"); setShowTopUp(false); }} style={{ border: "2px solid #e11d48", borderRadius: 12, padding: 12, marginBottom: 8, cursor: "pointer" }}>
                       <div style={{ fontWeight: "bold" }}>⭐ PAKET SULTAN - Rp 150.000</div>
              <div style={{ fontSize: 11, color: "#e11d48" }}>Sudah Transfer, Konfirmasi WA</div>
            </div>
            <div style={{ background: "#f3f4f6", borderRadius: 12, padding: 10, fontSize: 12, marginBottom: 12 }}>📷 BRI - 010001033112537 <br /> BCA - 2782303610 <br /> a.n. YANA.PERMANA</div>
            <button onClick={() => setShowTopUp(false)} style={{ background: "#111", color: "white", padding: "10px 16px", borderRadius: 10, fontWeight: "bold", width: "100%", border: "none" }}>Tutup</button>
          </div>
        </div>
      )}
    </div>);
}