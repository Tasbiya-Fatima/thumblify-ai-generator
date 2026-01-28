import express from "express";
import Thumbnail from "../models/Thumbnail";
import { generateThumbnail, deleteThumbnail } from "../controllers/ThumbnailController";
import protect from "../middlewares/auth";

const ThumbnailRouter = express.Router();

ThumbnailRouter.post('/generate',protect,generateThumbnail)
ThumbnailRouter.delete('/delete/:id',deleteThumbnail)

export default ThumbnailRouter;