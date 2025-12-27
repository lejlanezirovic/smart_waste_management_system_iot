import { Injectable } from "@angular/core";
import {Database,ref,onValue,set} from '@angular/fire/database';
import { Observable } from "rxjs";
import {map} from 'rxjs/operators';
import { NotificationService } from "../notifications/notifications.service";
import { Notification } from "../notifications/notifications.service";
export interface Bin {
    firebaseKey:string;
    id:string;
    fillPercent:number;
    lastMeasured?:string; //time stamp
    status:string;
    priority:string;
    location:BinLocation;
    lastNotifiedAt?:number;
}

export interface BinLocation{
    lat:number;
    lng:number;
    place:string;
}
@Injectable({
    providedIn:'root'
})
export class BinService{
    constructor(private db:Database, private notificationService:NotificationService)
    {

    }
    getBins():Observable<Bin[]>{
        return  new  Observable<Bin[]>(observer=> {
            const binsRef=ref(this.db,'bins');
            
            onValue(binsRef, snapshot=>{//onValue slusa bazu u realnom vremenu ,kad se promjeni podatak ponovo se poziva
                const data=snapshot.val();//vraca nam values iz baze 
                    //vraca nam sve binove (bin1, bin2,bin3,bin4)
                    
                if(!data){//ako nema kanti u listi bins posalji praznu listu
                    observer.next([]);return;
                }
                const bins:Bin[]=[];//lokalna lista kanti
                Object.keys(data).forEach(key=>{//prolazimo kroz sve objekte cvorove u bazi

                    const raw=data[key];//jedan zapis iz baze
                    if(!raw.fillPercent && !raw.location){
                        return;
                    }//zastita od nevalidnih podataka

                    const bin:Bin={
                        firebaseKey:key,
                        ...raw
                    };//spajanje firebase kljuca i podataka

                    if(bin.fillPercent>=80 && bin.priority==='RED'){
                        this.tryToCreateNotification(bin);
                    }
                    bins.push(bin);
                });
                //ovo je logika slanja notifikacije ukoliko je kanta koju dohvatimo iz baze >80%
                observer.next(bins);//SALJE PODATKE KOMPONENTAMA
            }); 
        });  
    }

    tryToCreateNotification(bin:Bin):void{
        const now = Date.now();
        //kreiram objekat tipa notification
       if(bin.lastNotifiedAt && now-bin.lastNotifiedAt<6*60*60*1000){
            return;//anti-spam mehanizam 1 notifikacija na 6h
       }
       this.notificationService.createNotification({
            id:bin.firebaseKey,//dodano
            binId:bin.id,
            message:`Upozorenje ${bin.id} kanta je ${bin.fillPercent} % puna`,
            fillPercent:bin.fillPercent,
            locationPlace:bin.location.place,
            createdAt:Date.now(),
            decision:null//ne odlucujemo u tom trenutku
        });
        const binRef=ref(this.db, `bins/${bin.firebaseKey}/lastNotifiedAt`);
        set(binRef,now);//u ovu bazu u ovo mjesto upisujemo kad je zadnji put bila notifikacija
    }
}