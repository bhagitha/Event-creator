import React from "react";
import { useRecoilState } from "recoil";
import { backgroundModalState } from "../recoil/eventState";
import defaultBg from "../assets/background/img-1.webp"; // <-- place your default image here

export default function LeftPreview() {
//   const [bg, setBg] = useState<string>(defaultBg);
    const [bg, setBg] = useRecoilState(backgroundModalState);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setBg(url);
  };

  return (
    <div style={styles.wrapper}>
      {/* Flyer Preview */}
      <div
         style={{
          ...styles.flyer,
          backgroundImage: `url(${bg || defaultBg})`,
        }}
      >
      
      </div>

      {/* Change Background Button */}
      <label style={styles.uploadBox}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <img src="/icons/illustration.png" width={16} /> {/* optional */}
          Change background
        </span>
        <input
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleFileSelect}
        />
      </label>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "380px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  } as React.CSSProperties,

  flyer: {
    width: "100%",
    height: "380px",
    borderRadius: "20px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
    position: "relative",
  } as React.CSSProperties,

  textWrapper: {
    textAlign: "center",
    color: "white",
    fontSize: "50px",
    fontWeight: "900",
    letterSpacing: "-2px",
    textShadow: "0px 5px 18px rgba(0,0,0,0.4)",
    lineHeight: "0.9",
  } as React.CSSProperties,

  text: {
    display: "block",
  } as React.CSSProperties,

  uploadBox: {
    width: "100%",
    padding: "14px",
    textAlign: "center",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(12px)",
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.25)",
    color: "white",
    fontSize: "15px",
    fontWeight: 500,
  } as React.CSSProperties,
};
