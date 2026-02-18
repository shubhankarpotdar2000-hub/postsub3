import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost } from 'src/app/model/post';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { PostService } from 'src/app/services/post.service';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss']
})
export class PostListComponent implements OnInit {
@Input()info !: Ipost
  constructor(
    private _matdialog: MatDialog,
    private _postservice : PostService
  ) { }

  ngOnInit(): void {
  }

  onremovecard(post: number){
    let matconfig  = new MatDialogConfig()
    matconfig.data = `Are you sure you want to remove this card with id <strong> ${this.info.id}</strong>`
    matconfig.width = '400px'

    let matref= this._matdialog.open(GetConfirmComponent, matconfig)
    .afterClosed().subscribe(flag =>{
      if(flag){
        this._postservice.removecard(this.info).subscribe({
          next: data =>{
            this._postservice.setremovecard(post)
          },
          error : err=>{
            console.log(err);
            
          }
        })
      }
    }
   
    )
  }

  onEditcard(card: Ipost){
    this._postservice.editcardsub(card)
  }

}
