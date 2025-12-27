import { Component, OnInit } from '@angular/core';
import {CommonModule} from '@angular/common';
import { BinService, Bin } from '../../services/bin/bin.service';

@Component({
  selector: 'app-all-bins',
  imports: [CommonModule],
  templateUrl: './all-bins.html',
  styleUrl: './all-bins.scss',
})
export class AllBins implements OnInit {

  bins:Bin[]=[];
  priorityBins:Bin[]=[];

  constructor(private binService:BinService) {
    
  }
  ngOnInit(): void {
   this.binService.getBins().subscribe(bins=>{
      this.bins=bins;
      this.priorityBins=this.bins.sort((a,b)=>b.fillPercent-a.fillPercent);
   });
  }
}
