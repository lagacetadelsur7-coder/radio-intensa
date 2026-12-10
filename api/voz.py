import asyncio
from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import edge_tts

async def synth(text):
    communicate = edge_tts.Communicate(text, "es-AR-ElenaNeural", rate="-6%", pitch="+12Hz")
    audio = b""
    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio += chunk["data"]
    return audio

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        qs = parse_qs(urlparse(self.path).query)
        text = (qs.get("q", [""])[0] or "").strip()[:400]
        if not text:
            self.send_response(400)
            self.end_headers()
            self.wfile.write(b"falta q")
            return
        try:
            audio = asyncio.run(synth(text))
            if not audio:
                raise RuntimeError("sin audio")
            self.send_response(200)
            self.send_header("Content-Type", "audio/mpeg")
            self.send_header("Cache-Control", "public, max-age=86400")
            self.end_headers()
            self.wfile.write(audio)
        except Exception as e:
            self.send_response(502)
            self.end_headers()
            self.wfile.write(("voz no disponible: " + str(e)).encode())
