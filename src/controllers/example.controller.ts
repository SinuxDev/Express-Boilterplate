import { Request, Response, NextFunction } from 'express';
import { exampleService } from '../services/example.service';
import { asyncHandler } from '../middlewares/asyncHandler';
import { ApiResponse } from '../utils/response';
import { AppError } from '../utils/AppError';

class ExampleController {
  getAll = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const examples = await exampleService.findAll();
    ApiResponse.success(res, examples, 'Examples retrieved successfully');
  });

  getById = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const example = await exampleService.findById(id);

    if (!example) {
      throw new AppError('Example not found', 404);
    }

    ApiResponse.success(res, example, 'Example retrieved successfully');
  });

  create = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const example = await exampleService.create(req.body);
    ApiResponse.created(res, example, 'Example created successfully');
  });

  update = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const example = await exampleService.update(id, req.body);

    if (!example) {
      throw new AppError('Example not found', 404);
    }

    ApiResponse.success(res, example, 'Example updated successfully');
  });

  delete = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const example = await exampleService.delete(id);

    if (!example) {
      throw new AppError('Example not found', 404);
    }

    ApiResponse.success(res, null, 'Example deleted successfully');
  });
}

export const exampleController = new ExampleController();
