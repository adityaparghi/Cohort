import { atom, selector } from "recoil";

export const counterAtom = atom({
    default: 0,
    key: "counter"
})

//Selectors
export const eventSelectors = selector({
    key:"evenSelector",
    get: function({get}){
        const currentCount = get(counterAtom);
        const isEven = (currentCount % 2  == 0);
        return isEven;
    }
})