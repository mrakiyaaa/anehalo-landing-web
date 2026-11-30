import { THEME_COLORS, THEME_STORAGE_KEY } from "./theme";

const onStorageBlocked =
  process.env.NODE_ENV === "production" ? "return" : 'console.warn("Theme storage is unavailable",e);return';

/**
 * Runs in <head> before first paint so a saved theme never flashes the default colors.
 * It adds its own theme-color meta rather than editing the one Next.js renders: React owns that one and would
 * insert it again on hydration. Browsers use the first matching meta.
 */
export const themeScript = `(function(){
var d=document,t;
try{t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})}catch(e){${onStorageBlocked}}
if(t!=="light"&&t!=="dark")return;
d.documentElement.dataset.theme=t;
var m=d.createElement("meta");m.name="theme-color";m.content=${JSON.stringify(THEME_COLORS)}[t];
d.head.prepend(m);
})()`;
