import { api } from "@/lib/api/api";
import type {
  AppointmentPayload,
  AppointmentResponse,
} from "@/types/appointment";

export async function createAppointment(
  payload: AppointmentPayload
): Promise<AppointmentResponse> {
  const { data } = await api.post<AppointmentResponse>(
    "/appointments",
    payload
  );
  return data;
}
