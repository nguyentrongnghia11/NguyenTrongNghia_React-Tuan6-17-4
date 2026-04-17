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


export const todosState = atom({
  key: "todos",
  default: [{name: "Todo 1", completed: false}, {name: "Todo 2", completed: false}, {name: "Todo 3", completed: false}],
});

