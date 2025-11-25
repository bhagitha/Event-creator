import React, { useState } from "react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function GlassGroup() {
    const [dateModal, setDateModal] = useState(false);

    const [date, setDate] = useState<Date | null>(null);
    const [location, setLocation] = useState("");
    const [cost, setCost] = useState("");

    const formatDate = (d: Date) => {
        const pad = (n: number) => String(n).padStart(2, "0");
        return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}  ${pad(
            d.getHours()
        )}:${pad(d.getMinutes())}`;
    };

    return (
        <>
            {/* GROUP BOX */}
            <div style={styles.box}>

                {/* DATE & TIME */}
                <div style={styles.row1} onClick={() => setDateModal(true)}>
                    <img src="/icons/calendar.png" style={styles.icon} />
                    <span style={styles.text}>
                        {date ? formatDate(date) : "Date & time"}
                    </span>
                    {/* <img src="/icons/right-arrow.png" style={styles.arrow} /> */}
                </div>

                {/* DIVIDER */}
                <div style={styles.divider} />

                {/* LOCATION */}
                <div style={styles.row2}>
                    <img src="/icons/pin (1).png" style={styles.icon} />
                    <input
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        style={styles.input}
                    />
                </div>

                {/* DIVIDER */}
                <div style={styles.divider} />

                {/* COST */}
                <div style={styles.row3}>
                    <img src="/icons/money.png" style={styles.icon} />
                    <input
                        type="number"
                        placeholder="Cost per person"
                        value={cost}
                        onChange={(e) => setCost(e.target.value)}
                        style={styles.input}
                        min={1}
                    />
                </div>
            </div>

            {/* DATE PICKER MODAL */}
            {dateModal && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modal}>
                        <h3 style={{ marginTop: 0 }}>Select date & time</h3>

                        <ReactDatePicker
                            selected={date}
                            onChange={(d) => setDate(d)}
                            showTimeSelect
                            timeIntervals={15}
                            inline
                        />

                        <button style={styles.btn} onClick={() => setDateModal(false)}>
                            Done
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

const styles: { [key: string]: React.CSSProperties } = {
    box: {
        width: "100%",
        borderRadius: "18px",
        background: "rgba(0,0,0,0.25)",
        backdropFilter: "blur(18px)",
        border: "1px solid rgba(255,255,255,0.25)",
    },

    row1: {
        display: "flex",
        alignItems: "center",
        padding: "14px 0",
        cursor: "pointer",
        gap: "12px",
        background: "rgba(0,0,0,0.25)",
        borderRadius: "18px 18px 0 0",

        color: " rgb(194, 192, 192)",
    },
    row2: {
        display: "flex",
        alignItems: "center",
        padding: "14px 0",
        cursor: "pointer",
        gap: "12px",
        background: "rgba(0,0,0,0.25)",
        // borderRadius: "18px",

        color: " rgb(194, 192, 192)",
    },
    row3: {
        display: "flex",
        alignItems: "center",
        padding: "14px 0",
        cursor: "pointer",
        gap: "12px",
        background: "rgba(0,0,0,0.25)",
        borderRadius: "0 0 18px 18px",
        color: " rgb(194, 192, 192)",
        
    },

    divider: {
        width: "100%",
        height: "1px",
        background: "rgba(255,255,255,0.1)",
    },

    icon: {
        width: "22px",
        opacity: 0.9,
        paddingInlineStart:"2.5px"
    },

    arrow: {
        width: "18px",
        marginLeft: "auto",
        opacity: 0.8,
    },

    text: {
          color: " rgba(136, 136, 136, 1)",

        fontSize: "16px",
    },

    input: {
        flex: 1,
        border: "none",
        background: "transparent",
        fontSize: "16px",
        color: "white",
        outline: "none",
    },

    modalOverlay: {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        transition: "all 0.25s ease"

    },

    modal: {
         background: "rgba(0,0,0,0.45)",
        padding: "20px",
        borderRadius: "16px",
        width: "680px",        // LIMIT WIDTH
        maxHeight: "90vh",     // PREVENT OVERFLOW
        overflowY: "auto",
        textAlign: "center",
        transition: "all 0.25s ease"
    },

    btn: {
        marginTop: "16px",
        padding: "10px 14px",
        background: "#6f51f5ff",
        color: "white",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        width: "100%",
        fontSize: "16px",
    },
};
