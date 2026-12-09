import { happenings } from "./happenings";
/** A month spotlight never includes a neighbouring month's listings. */
export const monthSlides = (index: number) => happenings.filter(item => item.monthIndex === index);
