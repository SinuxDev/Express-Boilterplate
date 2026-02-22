import { Router } from 'express';
import { exampleController } from '../controllers/example.controller';
import { validateRequest } from '../middlewares/validateRequest';
import { exampleValidation } from '../validations/example.validation';
import { uploadImages } from '../config/storage.config';
import { asyncHandler } from '../middlewares/asyncHandler';
import { ApiResponse } from '../utils/response';
import { processUploadedFile } from '../middlewares/uploadMiddleware';

const router = Router();

router.get('/', exampleController.getAll);

router.get('/:id', validateRequest(exampleValidation.getById), exampleController.getById);

router.post('/', validateRequest(exampleValidation.create), exampleController.create);

router.post(
  '/with-image',
  uploadImages.single('image'),
  validateRequest(exampleValidation.create),
  asyncHandler(async (req, res) => {
    const fileInfo = req.file ? processUploadedFile(req.file) : null;

    const exampleData = {
      ...req.body,
      imageUrl: fileInfo?.url,
    };

    ApiResponse.success(
      res,
      { example: exampleData, file: fileInfo },
      'Example with image created'
    );
  })
);

router.put('/:id', validateRequest(exampleValidation.update), exampleController.update);

router.delete('/:id', validateRequest(exampleValidation.delete), exampleController.delete);

export default router;
