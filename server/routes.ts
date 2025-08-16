import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all schemes
  app.get("/api/schemes", async (req, res) => {
    try {
      const schemes = await storage.getAllSchemes();
      res.json(schemes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch schemes" });
    }
  });

  // Get scheme by ID
  app.get("/api/schemes/:id", async (req, res) => {
    try {
      const scheme = await storage.getSchemeById(req.params.id);
      if (!scheme) {
        return res.status(404).json({ message: "Scheme not found" });
      }
      res.json(scheme);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch scheme" });
    }
  });

  // Get scheme details
  app.get("/api/schemes/:id/details", async (req, res) => {
    try {
      const details = await storage.getSchemeDetails(req.params.id);
      if (!details) {
        return res.status(404).json({ message: "Scheme details not found" });
      }
      res.json(details);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch scheme details" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
