import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";

const validateBody =
  (validationSchema: ZodType<any>) =>
  async (req: Request, res: Response, next: NextFunction) => {
    const body = req.body;
    const result = await validationSchema.safeParseAsync(body);

    if (!result.success) {
      const validationErrors = result.error;
      const errors: Array<{ path: string; message: string }> = [];
      for (const error of validationErrors.issues) {
        errors.push({
          path: error.path[0] as string,
          message: error.message,
        });
      }
      return res.status(422).json({
        errors,
      });
    }
    req.body = result.data;
    next();
  };

export default validateBody;
