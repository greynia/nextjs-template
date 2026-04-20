import { authHandlers } from "./auth";
import { supplierHandlers } from "./supplier";
import { taskHandlers } from "./task";

export const handlers = [
  ...authHandlers,
  ...supplierHandlers,
  ...taskHandlers,
];
