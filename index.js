import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.json({
      success: true,
          message: "Backend EL ZAHABI berhasil online 🚀"
            });
            });

            export default app;