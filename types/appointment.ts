import type { Psychologist } from "@/types/psychologist";

export type AppointmentFormValues = {
  name: string;
  phone: string;
  time: string;
  email: string;
  comment: string;
};

export type AppointmentPayload = AppointmentFormValues & {
  psychologistId: Psychologist["id"];
};

export type AppointmentResponse = {
  status: number;
  message: string;
  data?: unknown;
};
