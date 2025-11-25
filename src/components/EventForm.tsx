import React, { type JSX } from "react";
import { useRecoilState } from "recoil";
import { eventState } from "../recoil/eventState";
// import ModuleSelector from "./ModuleSelector";
// import BackgroundPicker from "./BrackgroundPicker";
import { saveDraft } from "../mock/backend";
import GlassGroup from "./GroupInputContainer";

/**
 * EventForm - main form to edit event fields and trigger mock save
 */
export default function EventForm(): JSX.Element {
  const [event, setEvent] = useRecoilState(eventState);
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState("");

  function update<K extends keyof typeof event>(key: K, val: typeof event[K]) {
    setEvent((s) => ({ ...s, [key]: val }));
  }

  async function handleSave() {
    setSaving(true);
    setMessage("Saving draft...");
    try {
      const res = await saveDraft(event);
      setMessage(`Saved (id: ${res.id})`);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setMessage("Save failed");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 2500);
    }
  }
  async function handleCustomise() {
    
  }

  return (
    <div className="form" role="main">
      <div>
        <div className="title">Name your event</div>
       
      </div>

      <div className="card" aria-label="Event details">
    

        <div className="input" >
            <div style={styles.row}>
        <img src="/icons/diskette.png" style={styles.icon} />
         
          <input value={event.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Enter phone number to save draft" />
        </div></div>

     
<GlassGroup></GlassGroup>
      

        <div style={{ marginTop: 8 }}>
          {/* <label style={{ display: "block", color: "rgba(97, 95, 95, 0.85)", marginBottom: 6 }}>Describe your event</label> */}
          <textarea
          className="input"
            rows={3}
            value={event.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Describe your event"
            style={{ width: "100%", resize: "vertical", borderRadius: 10, padding: 10,color: "rgba(164, 159, 159, 0.85)" ,background: "rgba(0,0,0,0.25)"}}
          />
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <div className="chip">+ Capacity</div>
          <div className="chip">+ Photogallery</div>
          <div className="chip">+ Links</div>
        </div>
      </div>

      {/* <ModuleSelector />

      <BackgroundPicker /> */}

      <div className="card customize">
        <div style={{ fontWeight: 600 }}>Customize your event your way</div>
        <div className="small" style={{ marginTop: 8 }}></div>
        <div style={{ marginTop: 12 }}>
          {event.modules.includes("Capacity") && <div className="small">• Capacity: <strong>{event.capacity ?? "not set"}</strong></div>}
          {event.modules.includes("Photo gallery") && <div className="small">• Photo gallery module configured</div>}
          {event.modules.includes("Links") && <div className="small">• External links module</div>}
        <button className="button" onClick={handleCustomise} disabled={saving}>{saving ? "Customising..." : "Customize"}</button>

        </div>
      </div>

      <div className="go-live">
        <button className="button" onClick={handleSave} disabled={saving}>{saving ? "Saving..." : "Go live"}</button>
      </div>

      <div style={{ textAlign: "center", marginTop: 6 }} className="small">{message}</div>
    </div>
  );
}
const styles: { [key: string]: React.CSSProperties } = {
     icon: {
        width: "20px",
        opacity: 0.9,
        // paddingInlineStart:"2.5px"
    },
    row: {
        display: "flex",
        alignItems: "center",
        padding: " 0 14px 0 14px  ",
        cursor: "pointer",
        // gap: "12px",
        background: "rgba(0,0,0,0.25)",
        borderRadius: "12px",
width:'100%',
        color: " rgb(194, 192, 192)",
    },
    
}

