import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  listBots,
  createBot,
  getBot,
  deleteBot,
} from "../controllers/botController.js";

const botRouter = Router();

botRouter.use(requireAuth);

botRouter.get("/", listBots);
botRouter.post("/", createBot);
botRouter.get("/:id", getBot);
botRouter.delete("/:id", deleteBot);

export default botRouter;
