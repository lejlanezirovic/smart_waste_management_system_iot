import { Component } from '@angular/core';
import {OnInit} from '@angular/core';
import { BinService , Bin} from '../../services/bin/bin.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-dashboard',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class Dashboard implements OnInit {

  bins:Bin[]=[];
  emptyCount=0;
  almostFullCount=0;
  fullCount=0;

  constructor(private binService:BinService){

  }
  ngOnInit(): void {
  
    this.binService.getBins().subscribe(bins=>{
        this.bins=bins;

        this.emptyCount=0;
        this.almostFullCount=0;
        this.fullCount=0;

        bins.forEach(bin=>{
          if(bin.fillPercent>=80){
            this.fullCount++;
          }
          if(bin.fillPercent>20 && bin.fillPercent<80){
            this.almostFullCount++;
          }
          if(bin.fillPercent<=20){
            this.emptyCount++;
          }
        });
    });
  }

}
