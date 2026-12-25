// Every photo and film has a smaller twin for phones, named "-phone":
// /images/loom.jpg -> /images/loom-phone.webp, /video/loom.mp4 -> /video/loom-phone.mp4
export const forPhone = (file) => file?.replace(/\.(\w+)$/, (_, type) => `-phone.${type === "mp4" ? "mp4" : "webp"}`);
