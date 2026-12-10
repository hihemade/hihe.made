import site from './data/site.json';

export const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';
export const igDm = () => `https://ig.me/m/${site.instagramHandle}`;
export const igProfile = () => `https://www.instagram.com/${site.instagramHandle}/`;
export const zaloLink = () => (site.zaloPhone ? `https://zalo.me/${site.zaloPhone.replace(/\D/g, '')}` : '');
export const statusLabel: Record<string, string> = { available: 'Còn hàng', preorder: 'Nhận đặt trước', soldout: 'Hết đợt này' };
