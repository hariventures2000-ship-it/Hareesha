import { ImageResponse } from "next/og";
import { company } from "@/content/site";
export const alt = `${company.name}: ${company.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OgImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0D1715", color: "#EFF5F0", padding: 72 }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 34, letterSpacing: 1 }}>
        <div style={{ display: "flex", alignItems: "center", width: 48, height: 48, justifyContent: "space-between", marginRight: 20 }}><div style={{ width: 13, height: 48, background: "#EFF5F0" }} /><div style={{ width: 14, height: 14, borderRadius: 7, background: "#D8ED80" }} /><div style={{ width: 13, height: 48, background: "#EFF5F0" }} /></div>
        {company.name}
      </div>
      <div style={{ display: "flex", fontSize: 104, letterSpacing: -5, lineHeight: 0.98, maxWidth: 1000 }}>{company.headline}</div>
      <div style={{ display: "flex", fontSize: 28, color: "#75C9B1" }}>{company.category}</div>
    </div>, size);
}
