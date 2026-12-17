// Plain http on another address than this computer's (a self-hosted container on the LAN or a
// tailnet) is not a secure context: the browser leaves out crypto.subtle there. The .NET
// runtime's dotnet.js checks for it as soon as it loads and stops, although it only uses it for
// the interpreter PGO cache, which is off. The editor doesn't use it either. An empty stand-in
// lets it start; HTTPS, localhost and 127.0.0.1 are unchanged.
// Local-lockdown fork: external file instead of an inline script, so the strict
// Content-Security-Policy (script-src 'self') allows it.
if (!window.isSecureContext && window.crypto && !window.crypto.subtle)
    Object.defineProperty(window.crypto, 'subtle', { value: {}, configurable: true });
