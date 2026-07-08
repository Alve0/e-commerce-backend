import { Request, Response, Router } from "express";

const router: Router = Router();

router.get("/test", (req: Request, res: Response) => {
  const uptime = process.uptime();
  res.json({ message: `Server is running. Uptime: ${uptime} seconds` });
});

export const  appRouter = router;
