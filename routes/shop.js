import express from "express";
import path from "path";

const router = express.Router();

export default router;

router.use("/", (req, res) => {
  console.log("shop");
  res.sendFile(path.join(import.meta.dirname, "..", "views", "shop.html"));
});
