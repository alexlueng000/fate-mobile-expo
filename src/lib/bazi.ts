import { apiClient } from '@/lib/api';
import type { BaziPaipanRequest, BaziPaipanResponse } from '@/types/bazi';

export async function calcPaipan(payload: BaziPaipanRequest, token?: string | null) {
  const response = await apiClient.post<BaziPaipanResponse>('/bazi/calc_paipan', payload, {
    token,
  });

  if (response.error) {
    throw new Error(response.error);
  }

  if (!response.mingpan) {
    throw new Error('后端没有返回命盘结果');
  }

  return response.mingpan;
}

