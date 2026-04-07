/* ═══════════════════════════════════════════════════════════════
   CRYPTO SECURITY — Main JavaScript
   Educational cryptography simulation platform
   ⚠️  All algorithms are SIMULATIONS for educational purposes only.
       Not suitable for real-world security applications.
═══════════════════════════════════════════════════════════════ */

// ── AUTH ──────────────────────────────────────────────────────
function handleLogin() {
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  const err  = document.getElementById('loginError');
  if (user === 'admin' && pass === '1234') {
    err.textContent = '';
    showPage('dashboardPage');
    showToast('✅ Access Granted. Welcome, ' + user + '!');
  } else {
    err.textContent = '⚠ Invalid credentials. Try admin / 1234';
    document.getElementById('loginUser').style.borderColor = 'var(--accent-orange)';
    document.getElementById('loginPass').style.borderColor = 'var(--accent-orange)';
    setTimeout(() => {
      document.getElementById('loginUser').style.borderColor = '';
      document.getElementById('loginPass').style.borderColor = '';
    }, 1500);
  }
}

function handleLogout() {
  showPage('loginPage');
  document.getElementById('loginUser').value = '';
  document.getElementById('loginPass').value = '';
  showToast('👋 Logged out successfully.');
}

// Allow Enter key on login form
document.addEventListener('DOMContentLoaded', () => {
  buildHexGrid();
  document.getElementById('loginPass').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleLogin();
  });
  document.getElementById('loginUser').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleLogin();
  });
  // Real-time key strength
  document.getElementById('keyInput').addEventListener('input', updateKeyStrength);
});

// ── PAGE NAVIGATION ───────────────────────────────────────────
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  // Reset nav active links
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
}

function selectCategory(type) {
  document.getElementById('ctrlCategory').value = type;
  updateAlgorithms();
  showPage('operationPage');
}

// ── HEX BACKGROUND ────────────────────────────────────────────
function buildHexGrid() {
  const grid = document.getElementById('hexGrid');
  if (!grid) return;
  for (let i = 0; i < 18; i++) {
    const hex = document.createElement('div');
    hex.className = 'hex';
    const size = 30 + Math.random() * 60;
    hex.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      animation-duration:${6 + Math.random()*14}s;
      animation-delay:${-Math.random()*12}s;
      opacity:${0.3 + Math.random()*0.4};
    `;
    grid.appendChild(hex);
  }
}

// ── ALGORITHM DROPDOWNS ───────────────────────────────────────
function updateAlgorithms() {
  const cat    = document.getElementById('ctrlCategory').value;
  const selAlg = document.getElementById('ctrlAlgorithm');
  selAlg.innerHTML = '';
  const opts = cat === 'symmetric'
    ? [['aes','AES'],['des','DES'],['blowfish','Blowfish'],['sha1','SHA-1'],['jca','JCA']]
    : [['rsa','RSA'],['dh','Diffie-Hellman']];
  opts.forEach(([v, l]) => {
    const o = document.createElement('option');
    o.value = v; o.textContent = l;
    selAlg.appendChild(o);
  });
  updateOperations();
}

function updateOperations() {
  const algo  = document.getElementById('ctrlAlgorithm').value;
  const selOp = document.getElementById('ctrlOperation');
  selOp.innerHTML = '';
  let ops = [];
  if (algo === 'sha1') {
    ops = [['hash','Hash']];
  } else if (algo === 'dh') {
    ops = [['keyexchange','Key Exchange']];
  } else if (algo === 'rsa') {
    ops = [['encrypt','Encrypt'],['decrypt','Decrypt']];
  } else {
    ops = [['encrypt','Encrypt'],['decrypt','Decrypt']];
  }
  ops.forEach(([v, l]) => {
    const o = document.createElement('option');
    o.value = v; o.textContent = l;
    selOp.appendChild(o);
  });
  updateUI();
}

function updateUI() {
  const algo = document.getElementById('ctrlAlgorithm').value;
  const op   = document.getElementById('ctrlOperation').value;
  // Show/hide DH panel
  document.getElementById('dhInput').style.display      = (algo === 'dh') ? 'block' : 'none';
  document.getElementById('standardInput').style.display = (algo === 'dh') ? 'none'  : 'block';
  // Key field visibility
  const showKey = !['sha1', 'dh'].includes(algo);
  document.getElementById('keyField').style.display = showKey ? 'block' : 'none';
  // Labels
  document.getElementById('inputLabel').textContent  = op === 'decrypt' ? 'CIPHERTEXT' : 'INPUT TEXT';
  document.getElementById('outputLabel').textContent = op === 'decrypt' ? 'DECRYPTED TEXT' : op === 'hash' ? 'HASH DIGEST' : op === 'keyexchange' ? 'SHARED SECRET' : 'CIPHERTEXT';
  // Execute button label
  const labels = { encrypt:'⚡ ENCRYPT', decrypt:'🔓 DECRYPT', hash:'# HASH', keyexchange:'🔄 COMPUTE' };
  document.getElementById('executeBtn').textContent = labels[op] || '⚡ EXECUTE';
}

function updateKeyStrength() {
  const key  = document.getElementById('keyInput').value;
  const fill = document.getElementById('ksFill');
  const lbl  = document.getElementById('keyStrengthLabel');
  const len  = key.length;
  let pct = 0, label = '—', color = 'var(--accent-cyan)';
  if (len === 0)       { pct = 0;  label = 'No key';         color = 'var(--text-dim)'; }
  else if (len < 4)    { pct = 15; label = 'Very Weak';      color = '#ff4444'; }
  else if (len < 8)    { pct = 35; label = 'Weak';           color = 'var(--accent-orange)'; }
  else if (len < 12)   { pct = 55; label = 'Moderate';       color = 'var(--accent-yellow)'; }
  else if (len < 16)   { pct = 75; label = 'Strong';         color = 'var(--accent-green)'; }
  else                 { pct = 100; label = 'Very Strong';   color = 'var(--accent-cyan)'; }
  fill.style.width      = pct + '%';
  fill.style.background = color;
  lbl.textContent       = `Key Strength: ${label} (${len} chars)`;
  lbl.style.color       = color;
}

// ── MAIN EXECUTOR ─────────────────────────────────────────────
function executeOperation() {
  const algo = document.getElementById('ctrlAlgorithm').value;
  const op   = document.getElementById('ctrlOperation').value;
  let result = '', secScore = 0, meta = {};

  if (algo === 'dh') {
    result = computeDiffieHellman();
    secScore = 72;
    meta = { algo: 'Diffie-Hellman', op: 'Key Exchange', key: 'N/A (math-based)' };
  } else {
    const text = document.getElementById('inputText').value.trim();
    const key  = document.getElementById('keyInput').value;
    if (!text) { showToast('⚠ Please enter input text.'); return; }
    if (!key && algo !== 'sha1') { showToast('⚠ Please enter a key.'); return; }

    if (op === 'encrypt') {
      result = encrypt(algo, text, key);
      meta = { algo: algo.toUpperCase(), op: 'Encryption', key };
    } else if (op === 'decrypt') {
      result = decrypt(algo, text, key);
      meta = { algo: algo.toUpperCase(), op: 'Decryption', key };
    } else if (op === 'hash') {
      result = sha1Simulate(text);
      meta = { algo: 'SHA-1', op: 'Hash', key: 'N/A (one-way)' };
    }
    secScore = getSecurityScore(algo, key);
  }

  document.getElementById('outputText').value = result;
  document.getElementById('outputMeta').style.display = 'block';
  document.getElementById('metaAlgo').textContent = meta.algo;
  document.getElementById('metaOp').textContent   = meta.op;
  document.getElementById('metaKey').textContent  = (meta.key && meta.key.length > 20) ? meta.key.slice(0,20)+'…' : meta.key;
  updateSecurityMeter(secScore, algo);
}

// ── ENCRYPTION SIMULATIONS ────────────────────────────────────

/**
 * DISPATCHER — routes to correct algorithm
 */
function encrypt(algo, text, key) {
  switch(algo) {
    case 'aes':      return aesSimEncrypt(text, key);
    case 'des':      return desSimEncrypt(text, key);
    case 'blowfish': return blowfishSimEncrypt(text, key);
    case 'jca':      return jcaSimEncrypt(text, key);
    case 'rsa':      return rsaSimEncrypt(text, key);
    default:         return '[Unknown algorithm]';
  }
}

function decrypt(algo, text, key) {
  switch(algo) {
    case 'aes':      return aesSimDecrypt(text, key);
    case 'des':      return desSimDecrypt(text, key);
    case 'blowfish': return blowfishSimDecrypt(text, key);
    case 'jca':      return jcaSimDecrypt(text, key);
    case 'rsa':      return rsaSimDecrypt(text, key);
    default:         return '[Unknown algorithm]';
  }
}

// ── HELPER UTILITIES ──────────────────────────────────────────

/** Simple XOR of byte with key-derived byte */
function xorByte(charCode, keyByte) {
  return charCode ^ keyByte;
}

/** Derive a numeric key array from a string key */
function deriveKeyBytes(key, length) {
  const bytes = [];
  for (let i = 0; i < length; i++) {
    bytes.push(key.charCodeAt(i % key.length) ^ ((i * 31 + 17) & 0xFF));
  }
  return bytes;
}

/** Encode bytes to hex string */
function bytesToHex(bytes) {
  return bytes.map(b => (b & 0xFF).toString(16).padStart(2,'0')).join('');
}

/** Decode hex string to bytes */
function hexToBytes(hex) {
  const bytes = [];
  for (let i = 0; i < hex.length; i += 2) {
    bytes.push(parseInt(hex.substr(i, 2), 16));
  }
  return bytes;
}

// ── AES SIMULATION ────────────────────────────────────────────
/**
 * AES Educational Simulation
 * Uses: SubBytes (S-Box lookup), ShiftRows, XOR MixColumns, AddRoundKey
 * Simulates 10 rounds (AES-128 style)
 * Output: Hex-encoded ciphertext
 */
const AES_SBOX = [
  0x63,0x7C,0x77,0x7B,0xF2,0x6B,0x6F,0xC5,0x30,0x01,0x67,0x2B,0xFE,0xD7,0xAB,0x76,
  0xCA,0x82,0xC9,0x7D,0xFA,0x59,0x47,0xF0,0xAD,0xD4,0xA2,0xAF,0x9C,0xA4,0x72,0xC0,
  0xB7,0xFD,0x93,0x26,0x36,0x3F,0xF7,0xCC,0x34,0xA5,0xE5,0xF1,0x71,0xD8,0x31,0x15,
  0x04,0xC7,0x23,0xC3,0x18,0x96,0x05,0x9A,0x07,0x12,0x80,0xE2,0xEB,0x27,0xB2,0x75,
  0x09,0x83,0x2C,0x1A,0x1B,0x6E,0x5A,0xA0,0x52,0x3B,0xD6,0xB3,0x29,0xE3,0x2F,0x84,
  0x53,0xD1,0x00,0xED,0x20,0xFC,0xB1,0x5B,0x6A,0xCB,0xBE,0x39,0x4A,0x4C,0x58,0xCF,
  0xD0,0xEF,0xAA,0xFB,0x43,0x4D,0x33,0x85,0x45,0xF9,0x02,0x7F,0x50,0x3C,0x9F,0xA8,
  0x51,0xA3,0x40,0x8F,0x92,0x9D,0x38,0xF5,0xBC,0xB6,0xDA,0x21,0x10,0xFF,0xF3,0xD2,
  0xCD,0x0C,0x13,0xEC,0x5F,0x97,0x44,0x17,0xC4,0xA7,0x7E,0x3D,0x64,0x5D,0x19,0x73,
  0x60,0x81,0x4F,0xDC,0x22,0x2A,0x90,0x88,0x46,0xEE,0xB8,0x14,0xDE,0x5E,0x0B,0xDB,
  0xE0,0x32,0x3A,0x0A,0x49,0x06,0x24,0x5C,0xC2,0xD3,0xAC,0x62,0x91,0x95,0xE4,0x79,
  0xE7,0xC8,0x37,0x6D,0x8D,0xD5,0x4E,0xA9,0x6C,0x56,0xF4,0xEA,0x65,0x7A,0xAE,0x08,
  0xBA,0x78,0x25,0x2E,0x1C,0xA6,0xB4,0xC6,0xE8,0xDD,0x74,0x1F,0x4B,0xBD,0x8B,0x8A,
  0x70,0x3E,0xB5,0x66,0x48,0x03,0xF6,0x0E,0x61,0x35,0x57,0xB9,0x86,0xC1,0x1D,0x9E,
  0xE1,0xF8,0x98,0x11,0x69,0xD9,0x8E,0x94,0x9B,0x1E,0x87,0xE9,0xCE,0x55,0x28,0xDF,
  0x8C,0xA1,0x89,0x0D,0xBF,0xE6,0x42,0x68,0x41,0x99,0x2D,0x0F,0xB0,0x54,0xBB,0x16
];

function aesSimEncrypt(text, key) {
  const keyBytes = deriveKeyBytes(key, 16);
  let result = [];
  for (let i = 0; i < text.length; i++) {
    let b = text.charCodeAt(i);
    // 10 rounds of: SubBytes → ShiftRow sim → XOR with round key
    for (let r = 0; r < 10; r++) {
      b = AES_SBOX[b & 0xFF];                        // SubBytes
      b = (b << (r % 4 + 1) | b >>> (8 - r % 4 - 1)) & 0xFF; // ShiftRow sim
      b = xorByte(b, keyBytes[(i + r) % 16]);        // AddRoundKey
      b = (b * 9 + 105) & 0xFF;                      // MixColumns sim
    }
    result.push(b);
  }
  return '[AES-SIM] ' + bytesToHex(result).toUpperCase();
}

function aesSimDecrypt(hex, key) {
  const clean = hex.replace('[AES-SIM] ', '').toLowerCase();
  if (!/^[0-9a-f]+$/.test(clean)) return '⚠ Invalid AES ciphertext. Expected AES-SIM encoded hex.';
  const keyBytes = deriveKeyBytes(key, 16);
  const bytes = hexToBytes(clean);
  let result = '';
  for (let i = 0; i < bytes.length; i++) {
    let b = bytes[i];
    // Reverse 10 rounds
    for (let r = 9; r >= 0; r--) {
      // Reverse MixColumns
      b = reverseMixColSim(b);
      // Reverse AddRoundKey
      b = xorByte(b, keyBytes[(i + r) % 16]);
      // Reverse ShiftRow
      b = (b >>> (r % 4 + 1) | b << (8 - r % 4 - 1)) & 0xFF;
      // Reverse SubBytes — find index in S-Box
      b = AES_SBOX.indexOf(b & 0xFF);
      if (b < 0) b = 0;
    }
    result += String.fromCharCode(b & 0xFF);
  }
  return result;
}

function reverseMixColSim(b) {
  // Modular inverse of (b * 9 + 105) mod 256
  // Solve: (x * 9 + 105) ≡ b (mod 256)
  // x = (b - 105) * modInv(9, 256)
  // modInv(9,256) = 57 (since 9*57=513=2*256+1)
  return ((b - 105 + 256) * 57) & 0xFF;
}

// ── DES SIMULATION ────────────────────────────────────────────
/**
 * DES Educational Simulation
 * Feistel structure, 16 rounds
 * Simulates: initial permutation, 16 Feistel rounds, final permutation
 */
function feistelRound(half, subkey) {
  // Expansion (simulate via rotate)
  const exp = ((half << 2) | (half >>> 6)) & 0xFF;
  // XOR with subkey
  const xored = exp ^ subkey;
  // S-Box substitution (simplified 4 S-boxes)
  const row = (xored >> 6) & 0x3;
  const col = (xored >> 2) & 0xF;
  const sbox = [[14,4,13,1,2,15,11,8,3,10,6,12,5,9,0,7],
                [0,15,7,4,14,2,13,1,10,6,12,11,9,5,3,8],
                [4,1,14,8,13,6,2,11,15,12,9,7,3,10,5,0],
                [15,12,8,2,4,9,1,7,5,11,3,14,10,0,6,13]];
  return sbox[row][col];
}

function desSimEncrypt(text, key) {
  const subkeys = generateDESSubkeys(key, 16);
  let result = [];
  for (let ci = 0; ci < text.length; ci++) {
    const charCode = text.charCodeAt(ci);
    // Initial permutation (IP simulation)
    let L = (charCode >> 4) & 0x0F;
    let R = charCode & 0x0F;
    // 16 Feistel rounds
    for (let round = 0; round < 16; round++) {
      const f = feistelRound(R, subkeys[round]);
      const newR = L ^ f;
      L = R;
      R = newR;
    }
    // Final permutation (FP = IP^-1)
    const output = ((R & 0xF) << 4) | (L & 0xF);
    result.push(output);
  }
  return '[DES-SIM] ' + bytesToHex(result).toUpperCase();
}

function desSimDecrypt(hex, key) {
  const clean = hex.replace('[DES-SIM] ', '').toLowerCase();
  if (!/^[0-9a-f]+$/.test(clean)) return '⚠ Invalid DES ciphertext.';
  // For decryption, use reversed subkey schedule
  const subkeys = generateDESSubkeys(key, 16).reverse();
  const bytes = hexToBytes(clean);
  let result = '';
  for (let ci = 0; ci < bytes.length; ci++) {
    const byte = bytes[ci];
    let L = (byte >> 4) & 0x0F;
    let R = byte & 0x0F;
    for (let round = 0; round < 16; round++) {
      const f = feistelRound(R, subkeys[round]);
      const newR = L ^ f;
      L = R;
      R = newR;
    }
    const output = ((R & 0xF) << 4) | (L & 0xF);
    result += String.fromCharCode(output);
  }
  return result;
}

function generateDESSubkeys(key, rounds) {
  const subkeys = [];
  for (let i = 0; i < rounds; i++) {
    const keyByte = key.charCodeAt(i % key.length);
    subkeys.push((keyByte ^ (i * 37 + 91)) & 0xFF);
  }
  return subkeys;
}

// ── BLOWFISH SIMULATION ───────────────────────────────────────
/**
 * Blowfish Educational Simulation
 * Variable key length, Feistel network
 * Simulates P-array XOR and F-function
 */
function blowfishSimEncrypt(text, key) {
  const P = generateBlowfishPArray(key);
  let result = [];
  for (let i = 0; i < text.length; i++) {
    let x = text.charCodeAt(i);
    // 16 rounds Feistel (simplified to 8 for byte-level simulation)
    for (let r = 0; r < 8; r++) {
      x ^= P[r];
      // F-function: split x into nibbles, lookup, XOR
      const a = (x >> 6) & 0x3;
      const b2 = (x >> 4) & 0x3;
      const c = (x >> 2) & 0x3;
      const d = x & 0x3;
      x = (((P[a+8] + P[b2+12]) ^ P[c+4]) + P[d+16]) & 0xFF;
    }
    x ^= P[17];
    result.push(x & 0xFF);
  }
  return '[BF-SIM] ' + bytesToHex(result).toUpperCase();
}

function blowfishSimDecrypt(hex, key) {
  const clean = hex.replace('[BF-SIM] ', '').toLowerCase();
  if (!/^[0-9a-f]+$/.test(clean)) return '⚠ Invalid Blowfish ciphertext.';
  const P = generateBlowfishPArray(key);
  const bytes = hexToBytes(clean);
  let result = '';
  for (let i = 0; i < bytes.length; i++) {
    let x = bytes[i];
    x ^= P[17];
    // Reverse 8 rounds
    for (let r = 7; r >= 0; r--) {
      const a = (x >> 6) & 0x3;
      const b2 = (x >> 4) & 0x3;
      const c = (x >> 2) & 0x3;
      const d = x & 0x3;
      x = (((P[a+8] + P[b2+12]) ^ P[c+4]) + P[d+16]) & 0xFF;
      x ^= P[r];
    }
    result += String.fromCharCode(x & 0xFF);
  }
  return result;
}

function generateBlowfishPArray(key) {
  // Generate 18 P-values from key
  const P = [];
  for (let i = 0; i < 18; i++) {
    const k1 = key.charCodeAt(i % key.length);
    const k2 = key.charCodeAt((i + 3) % key.length);
    P.push((k1 * 67 + k2 * 31 + i * 17) & 0xFF);
  }
  return P;
}

// ── SHA-1 SIMULATION ─────────────────────────────────────────
/**
 * SHA-1 Educational Simulation
 * Implements the actual SHA-1 algorithm using bitwise operations
 * Note: Real SHA-1 is computationally broken for collision resistance
 */
function sha1Simulate(text) {
  // Encode text as UTF-8 bytes
  function utf8Encode(str) {
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) { bytes.push(0xC0|(c>>6)); bytes.push(0x80|(c&0x3F)); }
      else { bytes.push(0xE0|(c>>12)); bytes.push(0x80|((c>>6)&0x3F)); bytes.push(0x80|(c&0x3F)); }
    }
    return bytes;
  }

  function rotl(n, s) { return ((n << s) | (n >>> (32 - s))) >>> 0; }
  function toHex(n) { return ('00000000' + (n >>> 0).toString(16)).slice(-8); }

  const bytes = utf8Encode(text);
  const bitLen = bytes.length * 8;

  // Padding
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0x00);
  // Append 64-bit big-endian bit length
  bytes.push(0, 0, 0, 0); // High 32 bits (assume < 2^32 bits)
  for (let s = 24; s >= 0; s -= 8) bytes.push((bitLen >>> s) & 0xFF);

  // Initial hash values
  let H0 = 0x67452301, H1 = 0xEFCDAB89, H2 = 0x98BADCFE, H3 = 0x10325476, H4 = 0xC3D2E1F0;

  // Process 512-bit blocks
  for (let i = 0; i < bytes.length; i += 64) {
    const W = [];
    for (let t = 0; t < 16; t++) {
      W[t] = (bytes[i+t*4]<<24)|(bytes[i+t*4+1]<<16)|(bytes[i+t*4+2]<<8)|bytes[i+t*4+3];
      W[t] = W[t] >>> 0;
    }
    for (let t = 16; t < 80; t++) W[t] = rotl(W[t-3]^W[t-8]^W[t-14]^W[t-16], 1);

    let a = H0, b = H1, c = H2, d = H3, e = H4;

    for (let t = 0; t < 80; t++) {
      let f, k;
      if (t < 20)       { f = (b & c) | ((~b) & d); k = 0x5A827999; }
      else if (t < 40)  { f = b ^ c ^ d;             k = 0x6ED9EBA1; }
      else if (t < 60)  { f = (b & c) | (b & d) | (c & d); k = 0x8F1BBCDC; }
      else              { f = b ^ c ^ d;             k = 0xCA62C1D6; }

      const temp = (rotl(a, 5) + f + e + k + W[t]) >>> 0;
      e = d; d = c; c = rotl(b, 30); b = a; a = temp;
    }
    H0 = (H0 + a) >>> 0; H1 = (H1 + b) >>> 0;
    H2 = (H2 + c) >>> 0; H3 = (H3 + d) >>> 0; H4 = (H4 + e) >>> 0;
  }
  return `[SHA-1] ${toHex(H0)}${toHex(H1)}${toHex(H2)}${toHex(H3)}${toHex(H4)}`.toUpperCase();
}

// ── JCA SIMULATION ────────────────────────────────────────────
/**
 * JCA (Java Cryptography Architecture) Educational Simulation
 * Demonstrates provider-based key derivation + AES-like structure
 */
function jcaSimEncrypt(text, key) {
  // Simulate JCA key derivation (PBKDF2-like: multiple hash rounds)
  let derivedKey = [];
  for (let i = 0; i < 16; i++) {
    let kbyte = key.charCodeAt(i % key.length);
    for (let r = 0; r < 1000; r++) { // Simulate iteration count
      kbyte = (kbyte * 7 + 13 + r) & 0xFF;
    }
    derivedKey.push(kbyte);
  }
  // CBC-like encryption with IV
  const iv = deriveKeyBytes(key + 'jca-iv', 8);
  let result = [];
  let prevBlock = iv[0];
  for (let i = 0; i < text.length; i++) {
    let b = text.charCodeAt(i) ^ prevBlock; // CBC XOR
    b = AES_SBOX[b & 0xFF];                // SubBytes
    b = xorByte(b, derivedKey[i % 16]);    // Key XOR
    prevBlock = b;
    result.push(b);
  }
  return '[JCA-SIM] ' + bytesToHex(result).toUpperCase();
}

function jcaSimDecrypt(hex, key) {
  const clean = hex.replace('[JCA-SIM] ', '').toLowerCase();
  if (!/^[0-9a-f]+$/.test(clean)) return '⚠ Invalid JCA ciphertext.';
  let derivedKey = [];
  for (let i = 0; i < 16; i++) {
    let kbyte = key.charCodeAt(i % key.length);
    for (let r = 0; r < 1000; r++) { kbyte = (kbyte * 7 + 13 + r) & 0xFF; }
    derivedKey.push(kbyte);
  }
  const iv = deriveKeyBytes(key + 'jca-iv', 8);
  const bytes = hexToBytes(clean);
  let result = '';
  let prevBlock = iv[0];
  for (let i = 0; i < bytes.length; i++) {
    let b = bytes[i];
    const encB = b;
    b = xorByte(b, derivedKey[i % 16]);
    b = AES_SBOX.indexOf(b & 0xFF);
    if (b < 0) b = 0;
    b ^= prevBlock;
    prevBlock = encB;
    result += String.fromCharCode(b & 0xFF);
  }
  return result;
}

// ── RSA SIMULATION ────────────────────────────────────────────
/**
 * RSA Educational Simulation
 * Uses small primes for demonstration only.
 * Real RSA uses 2048+ bit primes.
 */
const RSA_PRIMES = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43];

function rsaSimEncrypt(text, keyStr) {
  // Derive small p, q from key string
  const keyHash = simpleHash(keyStr);
  const p = RSA_PRIMES[keyHash % RSA_PRIMES.length];
  const q = RSA_PRIMES[(keyHash + 3) % RSA_PRIMES.length];
  const n = p * q;
  const phi = (p - 1) * (q - 1);
  // Pick e (public exponent) — must be coprime to phi
  let e = 3;
  while (gcd(e, phi) !== 1 && e < phi) e += 2;
  let result = [];
  for (let i = 0; i < text.length; i++) {
    const m = text.charCodeAt(i);
    if (m >= n) { result.push(m ^ (e & 0xFF)); continue; } // overflow fallback
    result.push(modPow(m, e, n));
  }
  return `[RSA-SIM n=${n} e=${e}] ` + result.join(',');
}

function rsaSimDecrypt(cipher, keyStr) {
  const match = cipher.match(/\[RSA-SIM n=(\d+) e=(\d+)\] (.+)/);
  if (!match) return '⚠ Invalid RSA ciphertext format.';
  const n = parseInt(match[1]);
  const e = parseInt(match[2]);
  const nums = match[3].split(',').map(Number);
  const phi = findPhiFromN(n);
  if (!phi) return '⚠ Could not factorize n for decryption.';
  const d = modInverse(e, phi);
  let result = '';
  for (let i = 0; i < nums.length; i++) {
    const c = nums[i];
    if (c >= n) { result += String.fromCharCode(c ^ (e & 0xFF)); continue; }
    result += String.fromCharCode(modPow(c, d, n));
  }
  return result;
}

function findPhiFromN(n) {
  for (let p = 2; p < 100; p++) {
    if (n % p === 0 && isPrime(p)) {
      const q = n / p;
      if (isPrime(q)) return (p - 1) * (q - 1);
    }
  }
  return null;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) return false;
  return true;
}

function modPow(base, exp, mod) {
  let result = 1; base = base % mod;
  while (exp > 0) {
    if (exp % 2 === 1) result = (result * base) % mod;
    exp = Math.floor(exp / 2);
    base = (base * base) % mod;
  }
  return result;
}

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

function modInverse(e, phi) {
  // Extended Euclidean Algorithm
  let [old_r, r] = [e, phi];
  let [old_s, s] = [1, 0];
  while (r !== 0) {
    const q = Math.floor(old_r / r);
    [old_r, r] = [r, old_r - q * r];
    [old_s, s] = [s, old_s - q * s];
  }
  return ((old_s % phi) + phi) % phi;
}

function simpleHash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) & 0x7FFFFFFF;
  return Math.abs(h);
}

// ── DIFFIE-HELLMAN ────────────────────────────────────────────
/**
 * Diffie-Hellman Key Exchange Simulation
 * g^a mod p, g^b mod p, shared = (g^b)^a mod p = (g^a)^b mod p
 */
function computeDiffieHellman() {
  const g = parseInt(document.getElementById('dhG').value) || 5;
  const p = parseInt(document.getElementById('dhP').value) || 23;
  const a = parseInt(document.getElementById('dhA').value) || 6;
  const b = parseInt(document.getElementById('dhB').value) || 15;

  if (!isPrime(p)) return `⚠ p=${p} is not prime. Please enter a prime number.`;
  if (g < 2 || g >= p) return `⚠ g must satisfy: 2 ≤ g < p.`;

  const A = modPow(g, a, p); // Alice's public key
  const B = modPow(g, b, p); // Bob's public key
  const S_A = modPow(B, a, p); // Alice's shared secret
  const S_B = modPow(A, b, p); // Bob's shared secret

  return [
    `═══ DIFFIE-HELLMAN KEY EXCHANGE ═══`,
    ``,
    `PUBLIC PARAMETERS:`,
    `  Prime Modulus (p) = ${p}`,
    `  Generator (g)     = ${g}`,
    ``,
    `ALICE:`,
    `  Private key (a)   = ${a}`,
    `  Public key  A     = g^a mod p = ${g}^${a} mod ${p} = ${A}`,
    ``,
    `BOB:`,
    `  Private key (b)   = ${b}`,
    `  Public key  B     = g^b mod p = ${g}^${b} mod ${p} = ${B}`,
    ``,
    `KEY EXCHANGE:`,
    `  Alice computes: B^a mod p = ${B}^${a} mod ${p} = ${S_A}`,
    `  Bob computes:   A^b mod p = ${A}^${b} mod ${p} = ${S_B}`,
    ``,
    `✅ SHARED SECRET = ${S_A}`,
    `   (Both arrive at same value: ${S_A === S_B ? 'YES ✓' : 'NO ✗'})`,
  ].join('\n');
}

// ── SECURITY SCORES ───────────────────────────────────────────
const SECURITY_DATA = {
  aes:      { score: 95, strength: 'Very High — AES-128/192/256 with 10/12/14 rounds', vuln: 'Side-channel attacks possible; key management critical', usage: 'File encryption, HTTPS, database security, disk encryption' },
  des:      { score: 28, strength: 'Weak — 56-bit effective key, 16 rounds Feistel', vuln: '⚠ Broken! Vulnerable to brute-force in hours. DES cracker exists since 1998', usage: 'Legacy systems only. Use 3DES or AES instead' },
  blowfish: { score: 78, strength: 'High — Variable key (32–448 bits), 16 rounds Feistel', vuln: 'Slow key setup; 64-bit block size susceptible to SWEET32 birthday attacks', usage: 'Password hashing (bcrypt), older VPN systems, file encryption' },
  sha1:     { score: 42, strength: 'Moderate — 160-bit hash, 80 rounds', vuln: '⚠ Collision attacks demonstrated (SHAttered 2017). Do not use for signatures', usage: 'Legacy checksum only. Use SHA-256/SHA-3 for new applications' },
  jca:      { score: 82, strength: 'High — Framework supports AES-256, RSA-4096', vuln: 'Security depends on underlying algorithm and provider implementation', usage: 'Java enterprise apps, Android security, server-side encryption' },
  rsa:      { score: 85, strength: 'High — Based on integer factorization hardness', vuln: 'Slow for large data; vulnerable to quantum computing (Shor\'s algorithm)', usage: 'Key exchange, digital signatures, SSL/TLS certificates, email encryption' },
  dh:       { score: 72, strength: 'High — Discrete logarithm problem hardness', vuln: 'Small primes vulnerable to Logjam attack; requires 2048+ bit primes in production', usage: 'Key exchange protocols, TLS/SSL handshake, secure messaging' },
};

function getSecurityScore(algo, key) {
  const base = SECURITY_DATA[algo]?.score ?? 50;
  const keyBonus = Math.min(key.length * 2, 20);
  return Math.min(base + (key.length >= 16 ? 5 : 0), 100);
}

function updateSecurityMeter(score, algo) {
  const fill = document.getElementById('smFill');
  const pct  = document.getElementById('secPercent');
  const data = SECURITY_DATA[algo] || {};
  // Animate
  setTimeout(() => {
    fill.style.width = score + '%';
    if (score >= 80) fill.style.background = 'linear-gradient(90deg, var(--accent-cyan), var(--accent-green))';
    else if (score >= 50) fill.style.background = 'linear-gradient(90deg, var(--accent-yellow), #ffaa00)';
    else fill.style.background = 'linear-gradient(90deg, var(--accent-orange), #ff2200)';
  }, 100);

  pct.textContent = score + '%';
  pct.style.color = score >= 80 ? 'var(--accent-cyan)' : score >= 50 ? 'var(--accent-yellow)' : 'var(--accent-orange)';
  document.getElementById('annoStrength').textContent = data.strength || '—';
  document.getElementById('annoVuln').textContent     = data.vuln     || '—';
  document.getElementById('annoUsage').textContent    = data.usage    || '—';
}

// ── ALGORITHM INFO MODAL ─────────────────────────────────────
const ALGO_INFO = {
  aes: {
    icon: '🔐', title: 'AES', sub: 'Advanced Encryption Standard · Symmetric',
    key: '128 / 192 / 256 bits', rounds: '10 / 12 / 14', block: '128 bits', sec: 'Very High',
    principle: 'AES is a substitution-permutation network. Each round consists of four transformations: SubBytes (non-linear S-Box substitution), ShiftRows (cyclic row shifts), MixColumns (Galois Field matrix multiplication), and AddRoundKey (XOR with round key derived via key schedule).',
    usecases: 'HTTPS/TLS, file system encryption (BitLocker, FileVault), wireless security (WPA2), VPNs, database encryption, government classified data (AES-256), cloud storage.',
    limitations: 'Implementation must protect against side-channel attacks (timing, power analysis). Key management is the primary vulnerability surface. Hardware acceleration required for high-throughput scenarios.'
  },
  des: {
    icon: '🔓', title: 'DES', sub: 'Data Encryption Standard · Symmetric (Legacy)',
    key: '56 bits effective', rounds: '16', block: '64 bits', sec: 'Broken',
    principle: 'DES uses a Feistel network with 16 rounds. The 64-bit block is split into left (L) and right (R) halves. Each round: L(i) = R(i-1), R(i) = L(i-1) XOR F(R(i-1), K(i)). The F-function involves expansion, XOR with subkey, 8 S-Box substitutions, and a permutation.',
    usecases: 'Historical: banking transactions (SWIFT), legacy military, ATM PIN encryption. All modern use cases should migrate to AES or 3DES minimum.',
    limitations: 'BROKEN — 56-bit key exhausted by brute force. The EFF DES Cracker (1998) broke DES in 22 hours. Should never be used for new systems. Vulnerable to linear and differential cryptanalysis.'
  },
  blowfish: {
    icon: '🐡', title: 'Blowfish', sub: 'Blowfish Cipher · Symmetric',
    key: '32 – 448 bits', rounds: '16', block: '64 bits', sec: 'Moderate',
    principle: 'Blowfish is a Feistel network with 16 rounds. Uses a large P-array (18 × 32-bit subkeys) and four 32-bit S-Boxes. The F-function splits the 32-bit half into four 8-bit quarters, performs S-Box lookups, and combines with modular addition and XOR. Key setup is intentionally slow (expensive).',
    usecases: 'Password hashing (bcrypt uses Blowfish core), file encryption, older VPN solutions, legacy enterprise applications.',
    limitations: '64-bit block size makes it vulnerable to SWEET32 birthday attacks in long sessions. Slow key expansion (good for passwords, bad for streaming). Replaced by AES in most modern applications. Twofish (successor) addresses these issues.'
  },
  sha1: {
    icon: '#', title: 'SHA-1', sub: 'Secure Hash Algorithm 1 · Hash Function',
    key: 'N/A (one-way)', rounds: '80', block: '512-bit chunks', sec: 'Broken',
    principle: 'SHA-1 processes input in 512-bit blocks. Each block expands to 80 32-bit words. Four rounds of 20 operations each use different non-linear functions (Ch, Parity, Maj) and round constants. The state (A,B,C,D,E) is updated each step using rotations, additions, and XOR. Output is a 160-bit (40 hex char) digest.',
    usecases: 'Legacy: Git commit hashes (being migrated), SSL certificates (deprecated), PGP key fingerprints (legacy). Do NOT use for digital signatures, certificate generation, or password hashing.',
    limitations: 'COLLISION BROKEN — Google/CWI SHAttered attack (2017) produced two different PDFs with same SHA-1 hash. Theoretical collision complexity: 2^63 (vs claimed 2^80). Use SHA-256 or SHA-3 for all new applications.'
  },
  jca: {
    icon: '☕', title: 'JCA', sub: 'Java Cryptography Architecture · Framework',
    key: 'Algorithm-dependent', rounds: 'Algorithm-dependent', block: 'Algorithm-dependent', sec: 'High',
    principle: 'JCA is a provider-based framework, not a single algorithm. It abstracts cryptographic operations behind APIs: Cipher, MessageDigest, Signature, KeyPairGenerator, etc. Providers (SunJCE, BouncyCastle, PKCS11) implement the algorithms. Key derivation uses PBKDF2 (Password-Based Key Derivation Function 2) with configurable iteration counts.',
    usecases: 'Java enterprise applications, Android platform security, server-side TLS, digital signature infrastructure, hardware security module (HSM) integration.',
    limitations: 'Security entirely dependent on chosen algorithm and provider. Default provider configurations may be weak. Requires careful selection of key sizes, IV generation, and padding schemes to avoid vulnerabilities.'
  },
  rsa: {
    icon: '🔑', title: 'RSA', sub: 'Rivest–Shamir–Adleman · Asymmetric',
    key: '2048 / 4096 bits', rounds: 'N/A (math-based)', block: 'Key-size dependent', sec: 'High',
    principle: 'RSA security relies on the computational difficulty of factoring large semiprimes. Keys: Choose primes p, q → n = p×q, φ(n) = (p-1)(q-1) → Choose e: gcd(e,φ(n))=1 → d = e⁻¹ mod φ(n). Public key: (n,e), Private key: (n,d). Encrypt: C = M^e mod n. Decrypt: M = C^d mod n.',
    usecases: 'TLS/SSL certificate signing, SSH key authentication, PGP/GPG email encryption, digital signatures (code signing, documents), key encapsulation in hybrid cryptosystems.',
    limitations: 'Slow for bulk data — typically used for key exchange only. 1024-bit keys considered broken; use 2048+ minimum, 4096 for long-term security. Quantum computers (Shor\'s algorithm) would break RSA — see Post-Quantum Cryptography (NIST PQC standards).'
  },
  dh: {
    icon: '🔄', title: 'Diffie-Hellman', sub: 'Key Exchange Protocol · Asymmetric',
    key: 'Variable (2048+ recommended)', rounds: 'N/A (math-based)', block: 'N/A', sec: 'High',
    principle: 'DH solves the problem of establishing a shared secret over an insecure channel without prior contact. Alice: picks secret a, sends g^a mod p. Bob: picks secret b, sends g^b mod p. Alice computes (g^b)^a = g^ab mod p. Bob computes (g^a)^b = g^ab mod p. Both get the same shared secret. An eavesdropper sees g^a and g^b but cannot compute g^ab (Discrete Log Problem).',
    usecases: 'TLS/HTTPS perfect forward secrecy (DHE/ECDHE), Signal protocol, IKE/IPsec VPNs, SSH session key negotiation, WhatsApp/iMessage end-to-end encryption.',
    limitations: 'Vulnerable to Logjam attack with 512/768-bit primes. Does not provide authentication (needs combined with signatures/certificates). Elliptic Curve Diffie-Hellman (ECDH) is more efficient and preferred for modern systems.'
  }
};

function showAlgoInfo() {
  const algo = document.getElementById('ctrlAlgorithm').value;
  const info = ALGO_INFO[algo];
  if (!info) return;
  document.getElementById('modalIcon').textContent      = info.icon;
  document.getElementById('modalTitle').textContent     = info.title;
  document.getElementById('modalSubtitle').textContent  = info.sub;
  document.getElementById('modalKey').textContent       = info.key;
  document.getElementById('modalRounds').textContent    = info.rounds;
  document.getElementById('modalBlock').textContent     = info.block;
  document.getElementById('modalSec').textContent       = info.sec;
  document.getElementById('modalPrinciple').textContent = info.principle;
  document.getElementById('modalUsecases').textContent  = info.usecases;
  document.getElementById('modalLimitations').textContent = info.limitations;
  document.getElementById('algoModal').classList.add('open');
}

function closeAlgoInfo() {
  document.getElementById('algoModal').classList.remove('open');
}

function closeModal(event) {
  if (event.target === document.getElementById('algoModal')) closeAlgoInfo();
}

// ── UTILITIES ─────────────────────────────────────────────────
function clearAll() {
  document.getElementById('inputText').value  = '';
  document.getElementById('keyInput').value   = '';
  document.getElementById('outputText').value = '';
  document.getElementById('outputMeta').style.display = 'none';
  document.getElementById('smFill').style.width = '0%';
  document.getElementById('secPercent').textContent = '0%';
  document.getElementById('annoStrength').textContent = 'Run an operation to see analysis';
  document.getElementById('annoVuln').textContent  = '—';
  document.getElementById('annoUsage').textContent = '—';
  document.getElementById('ksFill').style.width = '0%';
  document.getElementById('keyStrengthLabel').textContent = 'Key Strength: —';
  showToast('🗑️ Cleared all fields.');
}

function copyOutput() {
  const text = document.getElementById('outputText').value;
  if (!text) { showToast('⚠ Nothing to copy!'); return; }
  navigator.clipboard.writeText(text).then(() => {
    showToast('📋 Copied to clipboard!');
  }).catch(() => {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('📋 Copied!');
  });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}
