import dotenv from "dotenv";
import express from "express";

dotenv.config();

// eslint-disable-next-line no-console
console.info("환경 변수:", {
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,
  EXAMPLE_VARIABLE: process.env.EXAMPLE_VARIABLE,
});

const PORT = process.env.PORT || 3000;

const app: express.Express = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    message: "Hello World! Express 서버가 정상적으로 실행 중입니다.",
    timestamp: new Date().toISOString(),
    nodeVersion: process.version,
  });
});
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`🚀 Express 서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});

export default app;
