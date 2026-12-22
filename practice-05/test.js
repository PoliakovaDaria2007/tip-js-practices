import { createApiClient } from "./src/api-client.js";
import { createTaskApi } from "./src/task-api.js";

const client = createApiClient("http://127.0.0.1:5505/api");
const api = createTaskApi(client);

try {
    const res = await api.getTaskById(999);
    if (!res.ok) {
        console.log(`kind: "${res.kind}", status: ${res.status}`);
    }
} catch (err) {
    console.error("Необработанное исключение:", err);
}