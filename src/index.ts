import express, { Application } from "express";
import router from "./routes";

const app: Application = express();
app.use(express.json());

app.use("/api/v1", router);

const port = process.env.PORT;

app.listen(port, () => {
  console.log("Server is running in port: " + port);
});
