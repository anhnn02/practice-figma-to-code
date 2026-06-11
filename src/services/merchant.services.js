import { useApi } from '@/store/useApi';
export const MERCHANT_API_PATH = '/api/cms/merchants';
export const merchantServices = () => {
    const api = useApi();
    const getList = (params) => {
        return api.get(MERCHANT_API_PATH, { params });
    };
    const getDetail = (id) => {
        return api.get(`${MERCHANT_API_PATH}/${id}`);
    };
    const createMerchant = (data) => {
        return api.post(MERCHANT_API_PATH, data);
    };
    return {
        getList,
        getDetail,
        createMerchant,
    };
};
