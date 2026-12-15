export const THEME_STORAGE_KEY = "zm-theme";

/**
 * Runs in <head> before the page paints, so a visitor who chose dark never sees a light flash.
 * Light is the default; we only switch when the visitor picked dark before.
 */
export const themeInitScript = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
