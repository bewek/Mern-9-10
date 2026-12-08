import "module-alias/register";
import { getServer } from "./app";
import { config } from "./config";

const app = getServer();
const port = config.APP_PORT;

app.listen(port, () => {
  console.log("Server is running in port: " + port);
});
