// 云端分享后端（Supabase 项目）。
// 留空 = 关闭云端分享：照片墙、主题、祝福、手势等本地功能完全不受影响，
// 只是不提供「分享圣诞树 / 管理分享」入口，也不会向任何第三方后端上传数据。
// 想启用：填入自己的 Supabase 项目 URL 与 publishable key，
// 并按 supabase/README.md 部署 tree-share.sql、私有桶与 tree-share Edge Function。
export const SUPABASE_URL = 'https://hyaksvhdatxgopftptjt.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_K9ZBS5iIBlQJgiELcFKsVw_QjFZWBRW';
export const SHARE_ENABLED = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
