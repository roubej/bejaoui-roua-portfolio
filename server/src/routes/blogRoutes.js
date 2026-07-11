import express from 'express';
import * as blogController from '../controllers/blogController.js';

const router = express.Router();

router.get('/', blogController.getAllBlogPosts);
router.get('/:id', blogController.getBlogPostById);
router.post('/', blogController.createBlogPost);
router.put('/:id', blogController.updateBlogPost);
router.delete('/:id', blogController.deleteBlogPost);

export default router;
