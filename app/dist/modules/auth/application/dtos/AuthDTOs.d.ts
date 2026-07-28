/**
 * Data Transfer Objects for Auth/Users
 */
export interface CreateUserDTO {
    name: string;
    email: string;
    passkey: string;
}
export interface UpdateUserDTO {
    name?: string;
    email?: string;
    passkey?: string;
    active?: boolean;
}
export interface UserResponseDTO {
    id: number;
    name: string;
    email: string;
    active: boolean;
    createdAt: Date;
}
export interface AddDomainDTO {
    email: string;
    url: string;
}
export interface DomainResponseDTO {
    id: number;
    url: string;
    active: boolean;
    lastCheck: Date;
}
export interface GetDomainsResponseDTO {
    name: string;
    domains: string;
}
//# sourceMappingURL=AuthDTOs.d.ts.map