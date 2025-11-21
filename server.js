import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public'));

// app.post('/ask', async (req, res) => {
//   try {
//     const { question } = req.body;

//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_KEY}`,
//       {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           contents: [{ parts: [{ text: question }] }]
//         })
//       }
//     );

//     const data = await response.json();

//     res.json({
//       response:
//         data.candidates?.[0]?.content?.parts?.[0]?.text || "No valid response"
//     });

//   } catch (err) {
//     res.json({ response: "Server Error: " + err.message });
//   }
// });

// // Render uses PORT environment variable
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
app.post('/ask', async (req, res) => {
  try {
    const { question } = req.body;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateMessage?key=${process.env.GEMINI_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: {
            author: "user",
            content: [{ type: "text", text: question }]
          }
        })
      }
    );

    const data = await response.json();

    // 🔹 LOG FULL RESPONSE FOR DEBUGGING
    console.log("Full Gemini response:", JSON.stringify(data, null, 2));

    // Try to extract text
    const reply = data.message?.content?.map(c => c.text).join("\n") || "No valid response";

    res.json({ response: reply });

  } catch (err) {
    console.error("Error:", err);
    res.json({ response: "Server Error: " + err.message });
  }
});
