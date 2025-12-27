import { Component, OnInit, inject } from '@angular/core';
import { Injectable } from '@angular/core';
import { NotificationService } from '../../services/notifications/notifications.service';
import { Notification } from '../../services/notifications/notifications.service';
import { NgForOf } from '@angular/common';
import { CommonModule, DatePipe } from '@angular/common';
@Component({
  selector: 'app-notifications',
  imports: [NgForOf],
  templateUrl: './notifications.html',
  styleUrl: './notifications.scss',
})
export class Notifications implements OnInit {

  notifications:Notification[]=[];//pravimo listu notifikacija

  constructor(private notificationService:NotificationService){

  }
  ngOnInit(): void {
    this.notificationService.getNotifications(data=>{
      this.notifications=data;
    })
  }
  decision(notificationId:string, value:'YES'|'NO'){
    this.notificationService.setDecision(notificationId,value);
  }
   
}
