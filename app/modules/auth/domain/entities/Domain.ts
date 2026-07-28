/**
 * Domain Entity - Core domain entity for monitored domains owned by users
 */

export interface DomainEntity {
  id: number;
  url: string;
  active: boolean;
  lastCheck: Date;
}

export class Domain implements DomainEntity {
  id: number;
  url: string;
  active: boolean;
  lastCheck: Date;

  constructor(domain: DomainEntity) {
    this.id = domain.id;
    this.url = domain.url;
    this.active = domain.active;
    this.lastCheck = domain.lastCheck;
  }

  /**
   * Check if domain is being monitored
   */
  isMonitored(): boolean {
    return this.active;
  }

  /**
   * Pause monitoring
   */
  pauseMonitoring(): void {
    this.active = false;
  }

  /**
   * Resume monitoring
   */
  resumeMonitoring(): void {
    this.active = true;
  }
}
