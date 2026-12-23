import { pbkdf2Async } from '@noble/hashes/pbkdf2.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { bytesToHex, hexToBytes } from '@noble/hashes/utils.js';
import { getRandomBytes } from 'expo-crypto';

export interface PasswordRecord {
  salt: string;
  hash: string;
  iterations: number;
}

// Считается на самом телефоне в JS, поэтому число меньше серверного.
// Запись дополнительно лежит в зашифрованном хранилище (см. secureStorage).
const ITERATIONS = 2000;

async function derive(password: string, salt: string, iterations: number): Promise<string> {
  const key = await pbkdf2Async(sha256, password.normalize('NFKC'), hexToBytes(salt), {
    c: iterations,
    dkLen: 32,
  });
  return bytesToHex(key);
}

export async function hashPassword(password: string): Promise<PasswordRecord> {
  const salt = bytesToHex(getRandomBytes(16));
  return { salt, hash: await derive(password, salt, ITERATIONS), iterations: ITERATIONS };
}

export async function verifyPassword(password: string, record: PasswordRecord): Promise<boolean> {
  return (await derive(password, record.salt, record.iterations)) === record.hash;
}
