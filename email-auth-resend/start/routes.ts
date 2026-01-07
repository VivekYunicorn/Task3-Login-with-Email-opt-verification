/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

import AuthController from '#controllers/auth_controller'
import ExportController from '#controllers/exports_controller'
router.post('/register', [AuthController, 'register'])
router.post('/verify-otp', [AuthController, 'verifyOtp'])
router.post('/login', [AuthController, 'login'])
router.post('/forgot-password', [AuthController, 'forgotPassword'])
router.post('/reset-password', [AuthController, 'resetPassword'])

router.get('/export-users', [ExportController,'exportUsers'])


