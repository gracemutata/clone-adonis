import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { loginValidator } from '#validators/login'
import hash from '@adonisjs/core/services/hash'

export default class AuthController {
  async login({ request, response, auth, session }: HttpContext) {
    const payload = await request.validateUsing(loginValidator)

    try {
      const user = await User.query()
        .where('email', payload.login)
        .orWhere('username', payload.login)
        .firstOrFail()

      const isValid = await hash.verify(user.password, payload.password)

      if (!isValid) {
        session.flash('login_error', 'Mot de passe incorrect')

        return response.redirect().back()
      }

      await auth.use('web').login(user)

      return response.redirect('/feed')
    } catch (error) {
      console.log(error)

      session.flash('login_error', 'Compte introuvable')

      return response.redirect().back()
    }
  }
}
