export function ok(res, data, meta) {
    const response = { data, meta };
    res.status(200).json(response);
}
export function created(res, data) {
    const response = { data };
    res.status(201).json(response);
}
export function noContent(res) {
    res.status(204).send();
}
export function badRequest(res, message, details) {
    const response = { error: { code: "BAD_REQUEST", message, details } };
    res.status(400).json(response);
}
export function unauthorized(res, message = "Unauthorized") {
    const response = { error: { code: "UNAUTHORIZED", message } };
    res.status(401).json(response);
}
export function forbidden(res, message = "Forbidden") {
    const response = { error: { code: "FORBIDDEN", message } };
    res.status(403).json(response);
}
export function notFound(res, message = "Resource not found") {
    const response = { error: { code: "NOT_FOUND", message } };
    res.status(404).json(response);
}
export function conflict(res, message) {
    const response = { error: { code: "CONFLICT", message } };
    res.status(409).json(response);
}
export function internalError(res, message = "Internal server error") {
    const response = { error: { code: "INTERNAL_ERROR", message } };
    res.status(500).json(response);
}
export function serviceUnavailable(res, message) {
    const response = { error: { code: "SERVICE_UNAVAILABLE", message } };
    res.status(503).json(response);
}
//# sourceMappingURL=httpHelpers.js.map