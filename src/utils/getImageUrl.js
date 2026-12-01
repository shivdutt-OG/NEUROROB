import API_URL from '../config/api';

export const getImageUrl = (url) => {
  if (!url) return '/logo.svg';
  if (url.startsWith('http')) return url;
  const baseUrl = API_URL.replace(/\/api$/, '');
  return url.startsWith('/') ? `${baseUrl}${url}` : `${baseUrl}/${url}`;
};
