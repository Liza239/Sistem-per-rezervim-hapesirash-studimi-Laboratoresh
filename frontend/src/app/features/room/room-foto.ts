import { Room } from "./room.model";

export function fotoHapsires(r: Room): string | null {
    const emri = r.emri.toLowerCase();
    let foto: string | null =null;

    if (emri.includes('fizik')) foto = 'fizik.png';
    else if (emri.includes('kimi')) foto = 'kimi.png';
    else if (emri.includes('biologji')) foto = 'biologji.png';
    else if (emri.includes('teknologji') || emri.includes('robotik')) foto = 'tik.png';
    else if (r.lloji === 'individuale') foto = 'inividuale.png';
    else if (r.lloji === 'konference') foto = 'konference.png';
    else if (r.lloji === 'salle') foto = 'ligjerate.png';

    return foto ? `assets/spaces/${foto}` : null;
}

