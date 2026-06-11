import { useApi } from '@/store/useApi';

export const MERCHANT_API_PATH = '/api/cms/merchants';

export const merchantServices = () => {
  const api = useApi();

  const getList = (params: any) => {
    return api.get(MERCHANT_API_PATH, { params });
  };

  const getDetail = (id: number | string) => {
    return api.get(`${MERCHANT_API_PATH}/${id}`);
  };

  const createMerchant = (data: any) => {
    return api.post(MERCHANT_API_PATH, data);
  };

  return {
    getList,
    getDetail,
    createMerchant,
  };
};
