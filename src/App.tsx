
import { useRecoilValue } from "recoil";
import EventForm from "./components/EventForm";
import LeftPreview from "./components/LeftPreview";
import { backgroundModalState } from "./recoil/eventState";

export default function App() {
  const bg = useRecoilValue(backgroundModalState);

  return (
    <div style={styles.page}>
      {/* Background image layer */}
      <div
        style={{
          ...styles.bgImage,
          backgroundImage: `url(${bg || ""})`,
        }}
      />

      {/* Glass overlay */}
      <div style={styles.glassOverlay} />

      {/* Main content */}
      <div style={styles.content}>
        <LeftPreview />
        <EventForm />
      </div>
    </div>
  );
}
const styles: Record<string, React.CSSProperties> = {
  page: {
    position: "relative",
    width: "100%",
    minHeight: "100vh",
    overflow: "hidden",
  },

  bgImage: {
    position: "absolute",
    inset: 0,
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "blur(0px)",  
    zIndex: 0,
  },

  glassOverlay: {
    position: "absolute",
    inset: 0,
    backdropFilter: "blur(40px)",    
    WebkitBackdropFilter: "blur(40px)",
    background: "rgba(0,0,0,0.35)",   
    zIndex: 1,
  },

  content: {
    position: "relative",
    zIndex: 2,                 
    display: "flex",
    width: "100%",
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "40px",
    gap: "40px",
  },
};
