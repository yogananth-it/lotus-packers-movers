import { Router } from "express";
import { submitEnquiryHandler, getEnquiriesHandler } from "../controllers/enquiry.controller";

const router = Router();

router.post("/", submitEnquiryHandler);
router.get("/", getEnquiriesHandler);

export default router;