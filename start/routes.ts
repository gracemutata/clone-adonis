import router from '@adonisjs/core/services/router'
import AuthController from '#controllers/auth_controller'

router.get('/', async ({ view }) => {
  return view.render('pages/home')
})

router.post('/login', [AuthController, 'login'])
router.get('/feed', async ({ view, auth, response }) => {
  if (!auth.user) {
    return response.redirect('/')
  }

  return view.render('blog/feed', {
    user: auth.user,
  })
})
