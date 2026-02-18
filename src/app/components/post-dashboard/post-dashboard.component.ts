import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/services/post.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
postArr : Ipost[] =[]
  constructor(
    private _postservice : PostService,
    private _snackbar : SnackbarService
  ) { }

  trackById(id:number, post: Ipost){
    return post.id
  }

  ngOnInit(): void {
    this._postservice.fetchallcards().subscribe({
      next:data =>{
        this.postArr = data
        console.log(data);
        
      }
    })

    this.onaddcard();
    this.onremovecard()
    this.onupdatecard();
  }

  onaddcard(){
    this._postservice.addcardObs$.subscribe({
      next: data=>{
        this.postArr.unshift(data)
        this._snackbar.opensnackbar(`The card with id ${data.id} is added successfully`)
      }
    })
  }

  onremovecard(){
    this._postservice.removecardObs$.subscribe(res =>{
      let getIndex = this.postArr.findIndex(t=>t.id === res)
      this.postArr.splice(getIndex,1)
      this._snackbar.opensnackbar(`The card with id ${res} is removed successfully`)
    })
  }

  onupdatecard(){
    this._postservice.updatecardOBs$.subscribe(card=>{
      let getIndex = this.postArr.findIndex(t=>t.id === card.id)
      this.postArr[getIndex]=card
    })
  }

}
