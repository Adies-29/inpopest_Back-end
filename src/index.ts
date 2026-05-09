import express from "express";
import cors from "cors";
import eventRoute from "./routes/eventRoute";
import categoryRoute from "./routes/categoryRoute";
import pembicaraRoute from "./routes/pembicaraRoute";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get("/",(req, res) => {
    res.send("Ambagar!");
});

app.use("/events", eventRoute);
app.use("/category", categoryRoute);
app.use("/pembicara", pembicaraRoute);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});



