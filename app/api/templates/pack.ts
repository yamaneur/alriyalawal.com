import { createDecipheriv, createHmac, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const linkDays = 30;

function decodeKey(value: string | undefined) {
  const key = Buffer.from(value?.trim() ?? "", "base64");
  return key.length === 32 ? key : null;
}

export function packKey() {
  return decodeKey(process.env.WORKSHEET_BUNDLE_KEY);
}

// A portable link contains only its expiry and a signature, never the address.
// Derive a dedicated signing key so we never sign links with the archive key.
function sign(key: Buffer, expires: string) {
  const signingKey = createHmac("sha256", key).update("worksheet-links:v1").digest();
  return createHmac("sha256", signingKey).update(expires).digest("base64url");
}

export function issueLink(key: Buffer) {
  const expires = String(Date.now() + linkDays * 86_400_000);
  return `/worksheets?access=${expires}.${sign(key, expires)}`;
}

export function validLink(key: Buffer, access: unknown): access is string {
  if (typeof access !== "string" || !/^\d{13}\.[\w-]{43}$/.test(access)) return false;
  const [expires, signature] = access.split(".");
  if (Number(expires) <= Date.now()) return false;
  const matches = (secret: Buffer) =>
    timingSafeEqual(Buffer.from(signature), Buffer.from(sign(secret, expires)));
  if (matches(key)) return true;

  // Previously issued links keep their original expiry, but serve only the current archive.
  return [process.env.WORKSHEET_ARCHIVE_KEY, process.env.WORKSHEET_PACK_KEY].some((value) => {
    const previousKey = decodeKey(value);
    return previousKey !== null && matches(previousKey);
  });
}

export async function readPack(key: Buffer) {
  // One encrypted ZIP keeps the printable files out of the public assets.
  // Layout is 12 bytes of nonce, 16 bytes of authentication tag, then ciphertext.
  const file = await readFile(join(process.cwd(), "app/api/templates/worksheets.enc"));
  const decipher = createDecipheriv("aes-256-gcm", key, file.subarray(0, 12));
  decipher.setAuthTag(file.subarray(12, 28));
  return Buffer.concat([decipher.update(file.subarray(28)), decipher.final()]);
}
