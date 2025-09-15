import express from "express";
import {
  getAllPersonagens,
  getPersonagensById,
  createPersonagens,
  deletePersonagens, 
  updatePersonagem } from "../controllers/personagensController.js";

const router = express.Router();

router.get("/", getAllPersonagens);
router.get("/:id", getPersonagensById);
router.post("/", createPersonagens);
router.delete("/:id", deletePersonagens);
router.put("/:id", updatePersonagem);

export default router;