import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Add route for auth callback to make sure it's handled by the front-end router
  app.get('/auth/callback', (req, res) => {
    // Just forward all auth callbacks to the SPA front-end to handle
    res.redirect('/?auth_callback=true');
  });
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  const httpServer = createServer(app);

  return httpServer;
}
