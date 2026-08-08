let body = $response.body;
if (body) {
    let bytes;
    if (body instanceof ArrayBuffer) {
        bytes = new Uint8Array(body);
    } else if (typeof body === 'string') {
        bytes = new Uint8Array(body.length);
        for (let i = 0; i < body.length; i++) {
            bytes[i] = body.charCodeAt(i) & 0xFF;
        }
    } else {
        bytes = new Uint8Array(body);
    }
    const bgConfig = new Uint8Array([0x4A, 0x04, 0x32, 0x02, 0x08, 0x01]);
    let newBytes = new Uint8Array(bytes.length + bgConfig.length);
    newBytes.set(bytes, 0);
    newBytes.set(bgConfig, bytes.length);
    $done({ body: newBytes.buffer });
} else {
    $done({});
}
