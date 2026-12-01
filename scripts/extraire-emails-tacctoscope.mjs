import 'dotenv/config';
import { createDecipheriv, hkdfSync } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { Pool } from 'pg';

// Lecture seule. Emails des comptes (hors admins) ayant au moins une réponse
// TACCToscope dans 2 critères différents ou plus, réponses créées au plus tard
// le DATE_LIMITE inclus (heure de Paris).
//   node scripts/extraire-emails-tacctoscope.mjs > emails.txt

const DATE_LIMITE = '2026-11-10';

const ikm = Buffer.from(process.env.USER_ENCRYPTION_KEY, 'base64');
const encKey = Buffer.from(
    hkdfSync('sha256', ikm, Buffer.from('tacct-user-crypto'), 'tacct-user-enc', 32)
);

const decrypt = (v) => {
    if (typeof v !== 'string' || !v.startsWith('enc:v1:')) return v;
    const b = Buffer.from(v.slice(7), 'base64');
    const d = createDecipheriv('aes-256-gcm', encKey, b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString(
        'utf8'
    );
};

const ssl = existsSync('ca.pem')
    ? { ca: readFileSync('ca.pem', 'utf8'), rejectUnauthorized: false }
    : true;
const pool = new Pool({
    connectionString: process.env.SCALINGO_POSTGRESQL_URL.split('?')[0],
    ssl
});

const { rows } = await pool.query(
    `SELECT u.email
     FROM tacct."user" u
     JOIN tacct.tacctoscope_answer a ON a.user_id = u.id
     WHERE u.roles NOT LIKE '%ROLE_ADMIN%'
       AND a.created_at < (($1::date + 1)::timestamp AT TIME ZONE 'Europe/Paris')
     GROUP BY u.id, u.email
     HAVING COUNT(DISTINCT split_part(a.question_key, '.', 1)) >= 2`,
    [DATE_LIMITE]
);

const emails = rows.map((r) => decrypt(r.email)).sort();
for (const email of emails) console.log(email);
console.error(`${emails.length} compte(s) au ${DATE_LIMITE} inclus.`);

await pool.end();
