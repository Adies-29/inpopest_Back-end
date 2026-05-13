import { Request, Response  } from "express";
import { Peserta } from "../types/peserta";


let  peserta: Peserta[] =[];

export const getPeserta = (req: Request, res: Response) => {
    res.status(200).json({message: "Data peserta ditampilkan", data:peserta});
};

export const savePeserta = (req: Request, res: Response) => {
    const{id, name, email, phone} = req.body;

    if (!id || !name || !email || !phone) {
        res.status(500).json({ message: "yaa error" })
    };
    //validasi berhsail
    const newPeserta: Peserta = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
    };

    peserta.push(newPeserta);

    //jika data berhasil disimpan
    res.status(200).json({ message: "Data berhasil disimpan", peserta: newPeserta });
};
// menampilkan data peserta berdasrkan id
export const showPesertaById = (req: Request<{ id: string }>, res: Response): void => {
    const pesertaId = parseInt(req.params.id, 10);
    const pesertaData = peserta.find((p) => p.id === pesertaId);

    if (!pesertaData) {
        res.status(404).json({ success: false, message: 'Peserta tidak ditemukan' });
        return;
    }

    res.status(200).json({ success: true, data: pesertaData });
};
//4 mengupdate peserta berdasarkan id
export const updatePesertaById = (req: Request<{ id: string }>, res: Response) => {
    const pesertaId = parseInt(req.params.id, 10);
    const pesertaIndex = peserta.findIndex((p) => p.id === pesertaId);

    if (pesertaIndex === -1) {
        res.status(404).json({ success: false, message: 'Peserta tidak ditemukan' });
        return;
    }

    const existingPeserta = peserta[pesertaIndex];

    if (!existingPeserta) {
        res.status(404).json({ success: false, message: 'Event tidak valid' });
        return;
    }

    const { name, email, phone} = req.body;
    
    const updatedPeserta : Peserta  = {
        id: pesertaId,
        name: name || existingPeserta.name,
        email: email || existingPeserta.email,
        phone: phone || existingPeserta.phone,
    };

    peserta[pesertaIndex] = updatedPeserta;

    res.status(200).json({ success: true, message: 'Peserta berhasil diperbarui', data: peserta[pesertaIndex] });
};

//5 menghapus peserta berdasarkan id
export const deletePesertaById = (req: Request<{ id: string }>, res: Response) => {
    const pesertaId = parseInt(req.params.id, 10);
    const pesertaIndex = peserta.findIndex((p) => p.id === pesertaId);

    if (pesertaIndex === -1) {
        res.status(404).json({ success: false, message: 'Peserta tidak ditemukan' });
        return;
    }

    peserta.splice(pesertaIndex, 1);

    res.status(200).json({ success: true, message: 'Peserta berhasil dihapus' });
};
