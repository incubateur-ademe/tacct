import { spawn } from 'node:child_process';
import nodemailer from 'nodemailer';

const script = process.argv[2];
if (!script) {
    console.error('[cron] nom du script manquant');
    process.exit(1);
}

const LIGNES_GARDEES = 40;
const dernieresLignes = [];

const garder = (morceau) => {
    for (const ligne of morceau.toString().split('\n')) {
        if (!ligne.trim()) continue;
        dernieresLignes.push(ligne);
        if (dernieresLignes.length > LIGNES_GARDEES) dernieresLignes.shift();
    }
};

const creerTransporteur = () => {
    if (process.env.MAILER_DSN) return nodemailer.createTransport(process.env.MAILER_DSN);
    if (!process.env.MAILER_HOST) return null;
    const port = Number(process.env.MAILER_PORT ?? 587);
    const { MAILER_USER: user, MAILER_PASSWORD: pass } = process.env;
    return nodemailer.createTransport({
        host: process.env.MAILER_HOST,
        port,
        secure: port === 465,
        auth: user && pass ? { user, pass } : undefined
    });
};

const echapper = (texte) =>
    texte.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const alerter = async (cause, dureeSecondes) => {
    const destinataire = process.env.ALERTE_CRON_EMAIL;
    const transporteur = creerTransporteur();
    if (!destinataire || !transporteur) {
        console.warn('[cron] alerte non envoyée : ALERTE_CRON_EMAIL ou MAILER non configuré');
        return;
    }
    const app = process.env.APP ?? 'application inconnue';
    try {
        await transporteur.sendMail({
            from: { name: 'TACCT', address: process.env.ADMIN_MAIL ?? 'noreply@ademe.fr' },
            to: destinataire,
            subject: `[${app}] Échec du cron ${script}`,
            html: `<p>Le cron <strong>${echapper(script)}</strong> a échoué sur <strong>${echapper(app)}</strong> (${echapper(cause)}) après ${dureeSecondes} s.</p>
<p>Dernières lignes de log :</p>
<pre style="font-size:12px;white-space:pre-wrap">${echapper(dernieresLignes.join('\n'))}</pre>`
        });
        console.log('[cron] alerte envoyée');
    } catch (erreur) {
        console.error('[cron] échec d’envoi de l’alerte :', erreur);
    }
};

const debut = Date.now();
let termine = false;

const terminer = async (code, cause) => {
    if (termine) return;
    termine = true;
    if (code === 0) process.exit(0);
    await alerter(cause, Math.round((Date.now() - debut) / 1000));
    process.exit(code ?? 1);
};

const enfant = spawn('pnpm', ['run', script], {
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: process.platform === 'win32'
});

enfant.stdout.on('data', (morceau) => {
    process.stdout.write(morceau);
    garder(morceau);
});
enfant.stderr.on('data', (morceau) => {
    process.stderr.write(morceau);
    garder(morceau);
});
enfant.on('error', (erreur) => {
    garder(String(erreur));
    terminer(1, `lancement impossible : ${erreur.message}`);
});
enfant.on('close', (code, signal) => {
    terminer(code, signal ? `arrêt par le signal ${signal}` : `code de sortie ${code}`);
});
