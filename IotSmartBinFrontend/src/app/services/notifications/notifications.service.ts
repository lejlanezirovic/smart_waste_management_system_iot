import {Injectable, inject} from '@angular/core';
import {Database,ref, onValue,push, set} from '@angular/fire/database';
import { BinLocation } from '../bin/bin.service';

export interface Notification{
    id:string;
    binId:string;
    fillPercent:number;
    message:string;
    locationPlace: string;
    createdAt:number;
    decision:'YES'| 'NO'| null;
}
@Injectable({
    providedIn:'root'
})
export class NotificationService{
    //1. injektujemo bazu 
    private db=inject(Database);
    //radimo ref. na tabelu notifications u bazi 
    private notificationsRef=ref(this.db,'notifications');

    //3. dohvatamo sve notifikacije, historija
    getNotifications(callback:(data:Notification[])=>void):void{
        onValue(this.notificationsRef, snapshot=>{
            const data=snapshot.val();
            if(!data){//ako nema nikakvih notifikacija vrati mi praznu listu
                callback([]);
                return;
            }
            
            const notifications=Object.keys(data).map(key=>({//idemo cvor po cvor notifikacije lista
                id:key,
                ...data[key]
            }));
            callback(notifications.reverse())//najnovije notifikacije vrati prve!
        })
    }

    //kreiranje nove notifikacije
    //prima objekat tipa notification 
    createNotification(notification:Notification):void{
        const newNotificationRef=push(this.notificationsRef);
        set(newNotificationRef,notification);//zapisivanje u bazu
    }
    setDecision(notificationId:string, decision: 'YES'|'NO'):void{
        const notifRef=ref(this.db,`notifications/${notificationId}/decision`);
        set(notifRef,decision);//set upisuje podatke u bazu na odredjenom mjestu
    }
    //ref- refernca na cvor u bazi
    //ovo sve ide u bin service jer je notifikacija posljedica koja ce se desiti 

}