import { Request, Response  } from "express";
import { Category  } from "../types/category";

let category: Category  [] = [];


//1. menampilkan Event
export const getCategory = (req: Request, res: Response) => {
    res.json(category);
   
};

// menyimpan data event
export const saveCategory = (req: Request, res: Response) => {
    const {name} = req.body;
    
        // validasi sederhana
        if(!name) {
            res.status(500).json({message: "yaa erorr"})
        }
        //validasi berhsail
        const newCategory : Category = {
            id: Date.now(),
            name: name,
    
        };
    
        //jika sudah disusun simpan ke array
        category.push(newCategory);
    
        //jika data berhasil disimpan
        res.status(200).json({message : "Data berhasil disimpan", event: newCategory});
        
}

// menampilkan data event berdasrkan id
export const showEvent = (req: Request, res: Response) => {
   
} 
// mengupdate event berdasrkan id
export const updateEvent = (req : Request, res: Response) =>{
   
}
// menghapus event berdasarkan id
export const DeleteEvent = (req : Request, res: Response) =>{
   
    
};