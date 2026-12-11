'use strict';

const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const DiseaseController = require('../controllers/diseaseController');
const { isLoggedIn, isAdmin } = require('../middlewares/auth');

router.get('/', AuthController.landing);
router.get('/register', AuthController.registerForm);
router.post('/register', AuthController.register);
router.get('/login', AuthController.loginForm);
router.post('/login', AuthController.login);
router.get('/logout', AuthController.logout);

router.use(isLoggedIn);
router.get('/diseases', DiseaseController.list);
router.get('/diseases/:id/invoice', DiseaseController.invoice);

router.get('/diseases/add', isAdmin, DiseaseController.addForm);
router.post('/diseases/add', isAdmin, DiseaseController.add);
router.get('/diseases/:id/edit', isAdmin, DiseaseController.editForm);
router.post('/diseases/:id/edit', isAdmin, DiseaseController.edit);
router.post('/diseases/:id/delete', isAdmin, DiseaseController.destroy);
router.post('/diseases/:diseaseId/treatments/:treatmentId/status', isAdmin, DiseaseController.updateStatus);

module.exports = router;