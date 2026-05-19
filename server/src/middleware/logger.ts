import type { NextFunction, Request, Response } from "express";

import fs from "fs";

const logger = (req: Request, res: Response, next: NextFunction) => {
  const log = `\n[${new Date().toISOString().replace("T", " ").substring(0, 19)}] ${req.method} ${req.url} - IP: ${req.ip}\n`;

  fs.appendFile("logger.txt", log, (err) => {
    // console.log(err);
  });

  next();
};

export default logger;
