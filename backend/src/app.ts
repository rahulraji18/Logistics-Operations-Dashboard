import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import mainRoute from "./routes/routes";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./utils/swagger";

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api", mainRoute);

export default app;