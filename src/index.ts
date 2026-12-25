import express from "express";
import type { Application, Request, Response } from "express";
import "dotenv/config";
import cors from "cors";
const app: Application = express();
const PORT = process.env.PORT || 7000;

// * Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req: Request, res: Response) => {
  const quotes = [
    "Success is the sum of small efforts, repeated day in and day out.",
    "The beautiful thing about learning is that no one can take it away from you.",
    "Don't watch the clock; do what it does. Keep going.",
    "Education is the most powerful weapon which you can use to change the world.",
    "The future depends on what you do today.",
    "Study hard now, so you can choose your future later.",
    "Believe you can and you're halfway there.",
    "Every expert was once a beginner.",
    "Your limitation is only the one you set for yourself.",
    "Small progress is still progress.",
  ];

  const rows = quotes
    .map(
      (quote, index) =>
        `<tr><td>${index + 1}</td><td>“${quote}”</td></tr>`
    )
    .join("");

  return res.send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Quotes for Students</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        padding: 48px 20px;
        font-family: Arial, sans-serif;
        color: #1f2937;
        background: linear-gradient(135deg, #eef2ff, #fdf2f8);
      }
      main {
        width: min(900px, 100%);
        margin: auto;
      }
      h1 {
        margin: 0 0 24px;
        text-align: center;
        color: #3730a3;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        overflow: hidden;
        border-radius: 12px;
        background: #fff;
        box-shadow: 0 12px 30px rgba(55, 48, 163, 0.12);
      }
      th, td {
        padding: 16px 20px;
        border-bottom: 1px solid #e5e7eb;
        text-align: left;
      }
      th {
        background: #4f46e5;
        color: #fff;
      }
      th:first-child, td:first-child {
        width: 90px;
        text-align: center;
      }
      tr:last-child td { border-bottom: 0; }
      tbody tr:hover { background: #f8fafc; }
      @media (max-width: 600px) {
        body { padding: 24px 12px; }
        th, td { padding: 12px 10px; }
        th:first-child, td:first-child { width: 48px; }
      }
    </style>
  </head>
  <body>
    <main>
      <h1>Quotes for Student Success</h1>
      <table>
        <thead>
          <tr><th>Serial No.</th><th>Study Quote</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </main>
  </body>
</html>`);
});




app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));


