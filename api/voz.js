const crypto = require('crypto');

function gecToken() {
  const ticks = Math.floor((Date.now() / 1000 + 11644473600) / 300) * 300 * 10000000;
  const str = ticks.toFixed(0) + '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
  return crypto.createHash('sha256').update(str).digest('hex').toUpperCase();
}

module.exports = async (req, res) => {
  const text = String((req.query && req.query.q) || '').slice(0, 400).trim();
  if (!text) { res.status(400).send('falta q'); return; }
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const connId = crypto.randomUUID().replace(/-/g, '');
  const url = 'wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1'
    + '?TrustedClientToken=6A5AA1D4EAFF4E9FB37E23D68491D6F4'
    + '&Sec-MS-GEC=' + gecToken()
    + '&Sec-MS-GEC-Version=1-130.0.2849.68'
    + '&ConnectionId=' + connId;
  try {
    const audio = await new Promise((resolve, reject) => {
      const ws = new WebSocket(url, { headers: {
        'Origin': 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0'
      } });
      const chunks = [];
      const timer = setTimeout(() => { try { ws.close(); } catch (e) {} reject(new Error('timeout')); }, 20000);
      ws.binaryType = 'arraybuffer';
      ws.onopen = () => {
        ws.send('Content-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n'
          + '{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}');
        ws.send('X-RequestId:' + connId + '\r\nContent-Type:application/ssml+xml\r\nPath:ssml\r\n\r\n'
          + "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-AR'>"
          + "<voice name='es-AR-ElenaNeural'><prosody pitch='+0Hz' rate='+0%' volume='+0%'>"
          + esc + '</prosody></voice></speak>');
      };
      ws.onmessage = (ev) => {
        if (typeof ev.data === 'string') {
          if (ev.data.includes('Path:turn.end')) {
            clearTimeout(timer);
            try { ws.close(); } catch (e) {}
            resolve(Buffer.concat(chunks));
          }
        } else {
          const buf = Buffer.from(ev.data);
          const headerLen = buf.readUInt16BE(0);
          chunks.push(buf.slice(2 + headerLen));
        }
      };
      ws.onerror = (e) => { clearTimeout(timer); reject(new Error('ws error')); };
      ws.onclose = () => {
        if (chunks.length) { clearTimeout(timer); resolve(Buffer.concat(chunks)); }
      };
    });
    if (!audio.length) throw new Error('sin audio');
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.status(200).send(audio);
  } catch (e) {
    res.status(502).send('voz no disponible: ' + (e && e.message));
  }
};
