import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/services/post.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  isInEditmode :boolean = false
  postForm!: FormGroup
  editid !: number

  constructor(
    private _postservice: PostService
  ) { }

  ngOnInit(): void {
    this.createpostform()
    this.oneditpostcard()
  }

  createpostform(){
    this.postForm = new FormGroup({
      title : new FormControl(null, [Validators.required]),
      body : new FormControl(null, [Validators.required]),
      userId : new FormControl(null, [Validators.required]),

    })
  }

  onaddcard(){
      if(this.postForm.valid){
        let postOBJ = this.postForm.value

        this._postservice.addcard(postOBJ).subscribe({
          next: data =>{
            this.postForm.reset()
            this._postservice.setaddcard({
              ...postOBJ,
              id: data.title
            })
          }
        })
      }
  }

  oneditpostcard(){
    this._postservice.editcardObs$.subscribe(card=>{
      if(card){
        this.isInEditmode = true
        this.editid = card.id
        this.postForm.patchValue(card)
      }
    })
  }

onupdatepostcard(){
  if(this.postForm.valid){
    let UPDTAED_OBJ : Ipost ={
      ...this.postForm.value,
      id: this.editid
    }
    this._postservice.updatecard(UPDTAED_OBJ).subscribe({
      next: data =>{
        this.isInEditmode = false
        this.postForm.reset()
        this._postservice.setupdatedCard(UPDTAED_OBJ)
      },
      error : err=>{
        console.log(err);
        
      }
    })
  }
}

}
