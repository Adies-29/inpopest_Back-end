import { Request, Response  } from "express";
import { Pembicara } from "../types/pembicara";



let pembicara: Pembicara[] = [];

// menampilkan Pembicara
export const getPembicara = (req: Request, res: Response) => {
    res.json(pembicara);
};

// menyimpan data Pembicara
export const savePembicara = (req: Request, res: Response) => {
    const {id, name, role, foto} = req.body;

    // validasi error
    if(!name || !role || !foto){
        res.status(500).json({message: "yaa error"})
    };
    //validasi berhsail
    const newPembicara: Pembicara = {
        id: Date.now(),
        name: name,
        role: role,
        foto: foto,
    };

    //jika sudah disusun simpan ke array
    pembicara.push(newPembicara);

    //jika data berhasil disimpan
    res.status(200).json({message : "Data berhasil disimpan", pembicara: newPembicara});

};

// menampilkan data event berdasrkan id
export const showEvent = (req: Request, res: Response) => {
   res.json(pembicara);
} 
// mengupdate event berdasrkan id
export const updateEvent = (req : Request, res: Response) =>{
   res.json(pembicara);
}
// menghapus event berdasarkan id
export const DeleteEvent = (req : Request, res: Response) =>{
   res.json(pembicara);
    
}