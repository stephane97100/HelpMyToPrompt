import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client securely with server-only key and correct telemetry headers
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API route to generate a high-fidelity icon using gemini-2.5-flash-image
app.post("/api/generate-favicon", async (req, res) => {
  const { prompt } = req.body;
  if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
    return res.status(400).json({ error: "La description de l'icône est requise." });
  }

  try {
    const formattedPrompt = `Clean minimalist modern square app launcher icon or applet logo showing: ${prompt}. Styled as high-quality app icon clipart, flat vector design with clean gradients and contrast, isolated on solid back backdrop, favicon.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            text: formattedPrompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    let base64Image = null;
    if (response?.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          base64Image = part.inlineData.data;
          break;
        }
      }
    }

    if (!base64Image) {
      return res.status(500).json({ error: "Impossible de générer le rendu de l'icône." });
    }

    res.json({
      success: true,
      imageUrl: `data:image/png;base64,${base64Image}`,
    });
  } catch (err: any) {
    console.error("Erreur de génération d'icône:", err);
    res.status(500).json({ error: err.message || "Échec de génération de la ressource graphique." });
  }
});

// API route to check files existence and permissions (CHMOD)
app.get("/api/files-status", (req, res) => {
  const targetFiles = [
    { name: "instructions.md", path: path.join(process.cwd(), "instructions.md") },
    { name: "style.css", path: path.join(process.cwd(), "style.css") },
    { name: "script.js", path: path.join(process.cwd(), "script.js") },
    { name: "README.md", path: path.join(process.cwd(), "README.md") },
  ];

  const results = targetFiles.map((file) => {
    const exists = fs.existsSync(file.path);
    let permissions = "Unknown";
    let isWritable = false;
    let isReadable = false;
    let errorMsg = null;

    if (exists) {
      try {
        const stats = fs.statSync(file.path);
        // Get octal representation of file mode (e.g., '644')
        permissions = (stats.mode & 0o777).toString(8);
        
        // Check access
        try {
          fs.accessSync(file.path, fs.constants.W_OK);
          isWritable = true;
        } catch {
          isWritable = false;
        }

        try {
          fs.accessSync(file.path, fs.constants.R_OK);
          isReadable = true;
        } catch {
          isReadable = false;
        }
      } catch (err: any) {
        errorMsg = err.message;
      }
    }

    return {
      name: file.name,
      exists,
      permissions,
      isWritable,
      isReadable,
      errorMsg,
    };
  });

  res.json({ files: results });
});

// API route to write instructions.md or other files (style.css, script.js)
app.post("/api/write-file", (req, res) => {
  const { fileName, content } = req.body;

  if (!fileName || !["instructions.md", "style.css", "script.js", "README.md"].includes(fileName)) {
    return res.status(400).json({ error: "Invalid file name" });
  }

  const filePath = path.join(process.cwd(), fileName);
  try {
    // Write content with standard UTF-8 encoding
    fs.writeFileSync(filePath, content, "utf-8");

    // Try to explicitly set permissions to 0o644 (readable by all, writable by owner)
    let chmodSuccess = false;
    let chmodError = null;
    try {
      fs.chmodSync(filePath, 0o644);
      chmodSuccess = true;
    } catch (chmodErr: any) {
      chmodError = chmodErr.message;
    }

    const stats = fs.statSync(filePath);
    const finalPermissions = (stats.mode & 0o777).toString(8);

    res.json({
      success: true,
      message: `File ${fileName} successfully written.`,
      finalPermissions,
      chmodSuccess,
      chmodError,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: `Failed to write file: ${err.message}`,
    });
  }
});

// Serve Vite in dev or static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server", err);
});
