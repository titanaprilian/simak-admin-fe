import { ApiAxios } from "@utils/axios";
import { API_ENDPOINTS } from "@/app/api/api";
import type {
  Position,
  PositionListResponse,
  PositionSingleResponse,
  PositionFilters,
} from "../types/position";

export async function fetchPositions(params: PositionFilters = {}) {
  const { data } = await ApiAxios.get<PositionListResponse>(
    API_ENDPOINTS.POSITIONS.LIST,
    { params }
  );
  return data;
}

export async function fetchPositionById(id: string) {
  const { data } = await ApiAxios.get<PositionSingleResponse>(
    API_ENDPOINTS.POSITIONS.GET_BY_ID(id)
  );
  return data.data;
}

export async function createPosition(payload: {
  name: string;
  scopeType: string;
  isSingleSeat?: boolean;
}): Promise<{ position: Position; message: string }> {
  const { data } = await ApiAxios.post<PositionSingleResponse>(
    API_ENDPOINTS.POSITIONS.CREATE,
    payload
  );

  return {
    position: data.data,
    message: data.message,
  };
}

export async function updatePosition(
  id: string,
  payload: Partial<{
    name: string;
    scopeType: string;
    isSingleSeat: boolean;
  }>
): Promise<{ position: Position; message: string }> {
  const { data } = await ApiAxios.patch<PositionSingleResponse>(
    API_ENDPOINTS.POSITIONS.UPDATE(id),
    payload
  );

  return {
    position: data.data,
    message: data.message,
  };
}

export async function deletePosition(
  id: string
): Promise<{ position: Position; message: string }> {
  const { data } = await ApiAxios.delete<PositionSingleResponse>(
    API_ENDPOINTS.POSITIONS.DELETE(id)
  );

  return {
    position: data.data,
    message: data.message,
  };
}
