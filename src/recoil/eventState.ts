import { atom } from "recoil";
import type { EventModel } from "../types";

export const eventState = atom<EventModel>({
  key: "eventState",
  default: {
    name: "",
    phone: "",
    date: "",
    location: "",
    cost: "",
    description: "",
    backgroundUrl: "",
    modules: []
  }
});
export const backgroundModalState = atom<string>({
  key: "backgroundModalState",
  default: "",
});

