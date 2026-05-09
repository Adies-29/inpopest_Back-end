import { Request, Response  } from "express";
import { Event  } from "../types/event";

let events: Event[] = [];


//1. menampilkan Event
export const getEvents = (req: Request, res: Response) => {
   res.json(events);
};

// menyimpan data event
export const saveEvents = (req: Request, res: Response) => {
    const {name, date, location, description} = req.body;

    // validasi sederhana
    if(!name || !date || !location) {
        res.status(500).json({message: "yaa erorr"})
    }
    //validasi berhsail
    const newEvent : Event = {
        id: Date.now(),
        name: name,
        date: date,
        location: location,
        description: description,
    };

    //jika sudah disusun simpan ke array
    events.push(newEvent);

    //jika data berhasil disimpan
    res.status(200).json({message : "Data berhasil disimpan", event: newEvent});
   
};          

// menampilkan data event berdasrkan id
export const showEvent = (req: Request, res: Response) => {
   res.json(events);
} 
// mengupdate event berdasrkan id
export const updateEvent = (req : Request, res: Response) =>{
   res.json(events);
}
// menghapus event berdasarkan id
export const DeleteEvent = (req : Request, res: Response) =>{
   res.json(events);
    
}