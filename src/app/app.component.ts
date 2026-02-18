import { Component, OnInit } from '@angular/core';
import { SpinnerService } from './services/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'postsub3';
  isLoading : boolean = false

  constructor(
    private _spinner:SpinnerService
  ){}

  ngOnInit(): void {
    this._spinner.setspinnerstatus$.subscribe(res=>{
      this.isLoading = res
    })
  }

  
}
