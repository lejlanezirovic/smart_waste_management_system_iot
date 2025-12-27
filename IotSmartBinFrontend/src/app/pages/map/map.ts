import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';
import { BinService, Bin } from '../../services/bin/bin.service';
import { Notification , NotificationService} from '../../services/notifications/notifications.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-map',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './map.html',
  styleUrl: './map.scss',
})
export class Map implements OnInit {

  private map!:L.Map;
  activeNotification:Notification|null=null;
  constructor(private binService:BinService, private notificationService:NotificationService){

  }
  ngOnInit(): void {
   this.initMap();
   this.loadBins();

   this.notificationService.getNotifications(data=>{
       const latest=data.find(n=> !n.decision);
       if(latest){
        this.activeNotification=latest;
       }
   });
  }

  close():void{
    this.activeNotification=null;
  }
  private initMap():void{
    this.map=L.map('map').setView([43.3438, 17.8078], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
      attribution:'© OpenStreetMap'}).addTo(this.map);
  }
  private loadBins():void{
      this.binService.getBins().subscribe(bins=>{
        bins.forEach(bin=>{
          this.addMarker(bin);
        })
      })

  }

  private addMarker(bin:Bin):void{
    const icon=this.getIcon(bin.priority);
    L.marker(
      [bin.location.lat, bin.location.lng], {icon}
    ).addTo(this.map).bindPopup(` 
        <b>Kanta ${bin.id}</b><br>
        Popunjenost:${bin.fillPercent}%<br>
        Status:${bin.status}<br>
        Zadnje mjerenje:${bin.lastMeasured ?? 'N/A'}
      `);
  } 

  private getIcon(priority:string):L.Icon{
    const color=
      priority=='RED' ? 'red': 
      priority=='YELLOW' ? 'yellow': 'green';

      return L.icon({
        iconUrl:`https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${color}.png`,
        shadowUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize:[25,41],
        iconAnchor:[12,41]
      });
  }
}
