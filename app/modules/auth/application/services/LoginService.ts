/**
 * LoginService - Use case for user login
 */

import type { AuthenticationService } from "./AuthenticationService.js"

interface LoginRequestDTO {
  email: string
  passkey: string
}

interface LoginResponseDTO {
  token: string
  email: string
  name: string
}

export class LoginService {
  constructor(private authenticationService: AuthenticationService) {}

  async execute(request: LoginRequestDTO): Promise<LoginResponseDTO> {
    const { token, user } = await this.authenticationService.authenticate(
      request.email,
      request.passkey
    )

    return {
      token,
      email: user.email,
      name: user.name,
    }
  }
}
