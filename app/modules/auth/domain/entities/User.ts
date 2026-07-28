/**
 * User Entity - Core domain entity for user management
 */

export interface UserEntity {
  id: number;
  name: string;
  email: string;
  passkey: string;
  active: boolean;
  createdAt: Date;
}

export class User implements UserEntity {
  id: number;
  name: string;
  email: string;
  passkey: string;
  active: boolean;
  createdAt: Date;

  constructor(user: UserEntity) {
    this.id = user.id;
    this.name = user.name;
    this.email = user.email;
    this.passkey = user.passkey;
    this.active = user.active;
    this.createdAt = user.createdAt;
  }

  /**
   * Check if user is active
   */
  isActive(): boolean {
    return this.active;
  }

  /**
   * Deactivate user
   */
  deactivate(): void {
    this.active = false;
  }
}
