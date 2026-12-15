// Metro config: ใช้ค่า default ของ Expo และสลับ react-native-maps เป็นตัวแทน (stub) เมื่อรันบนเว็บ
// เพราะ react-native-maps ไม่รองรับ platform web (ใช้สำหรับ `npm run web` เพื่อดูหน้าจอ/ทดสอบบนเบราว์เซอร์)
const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === "web" && moduleName === "react-native-maps") {
    return { type: "sourceFile", filePath: path.resolve(__dirname, "src/common/maps.web-stub.tsx") };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
