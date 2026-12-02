export const SESSION_COMPRESSION = "x-valet-session-compression";

/** The browser cannot override Accept-Encoding, so it opts out through this header. */
export const SESSION_COMPRESSION_OFF = { [SESSION_COMPRESSION]: "off" };
