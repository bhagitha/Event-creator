import type { EventModel } from "../types";


export async function saveDraft(eventData: EventModel): Promise<{ ok: boolean; id: string; savedAt: number }> {
  console.log("Mock saving draft to backend...", eventData);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ok: true, id: "mock-event-" + Date.now(), savedAt: Date.now() });
    }, 700);
  });
}

export async function uploadImageMock(fileOrPath?: File | string): Promise<{ url: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!fileOrPath) return resolve({ url: "" });
      if (typeof fileOrPath === "string") {
        resolve({ url: fileOrPath });
      } else {
        const url = URL.createObjectURL(fileOrPath);
        resolve({ url });
      }
    }, 500);
  });
}
 