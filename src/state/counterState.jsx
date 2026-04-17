import { atom } from "recoil";

export const counterState = atom({
  key: "counterState",
  default: 0,
});


export const toggleState = atom({
  key: "toggleState",
  default: false,
});


export const userState = atom({
  key: "user",
  default: null,
});
