import { defineComponent } from "../../../../peba/component-factory.js";
const component = defineComponent(import.meta.url);
export const metadata = component.metadata;
export const create = component.create;
export default component.create;
