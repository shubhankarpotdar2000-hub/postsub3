import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../model/post';
import { SpinnerService } from './spinner.service';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(
    private _http : HttpClient,
    private _spinner: SpinnerService
  ) { }

  BASE_URL : string = environment.BASE_URL
  POST_URL :string = `${this.BASE_URL}/post.json`

  private addcardSub$: Subject<Ipost> = new Subject<Ipost>()
  addcardObs$: Observable<Ipost> = this.addcardSub$.asObservable()

  private removecardSub$: Subject<number> = new Subject<number>()
  removecardObs$: Observable<number> = this.removecardSub$.asObservable()


  private editcardsub$: Subject<Ipost> = new Subject<Ipost>()
  editcardObs$: Observable<Ipost> = this.editcardsub$.asObservable()

  private updatecardSub$: Subject<Ipost> = new Subject<Ipost>()
  updatecardOBs$: Observable<Ipost> = this.updatecardSub$.asObservable()


fetchallcards():Observable<Ipost[]>{
  return this._http.get(this.POST_URL).pipe(
    map((obj:any)=>{
      let postArr : Ipost[] = []
      for (const key in obj) {
       postArr.push({
        ...obj[key],
        id: key
       })
        
        
      }
      return postArr

      
    })
  )
}

addcard(card: Ipost):Observable<Ipost>{
  return this._http.post<Ipost>(this.POST_URL,card)
}

setaddcard(card: Ipost){
  this.addcardSub$.next(card)
}

removecard(post: Ipost):Observable<any>{
  let REMOE_URL : string = `${this.BASE_URL}/post/${post.id}.json`
  return this._http.delete(REMOE_URL)
}

setremovecard(post :number){
  this.removecardSub$.next(post)
}

editcardsub(cardp: Ipost){
  this.editcardsub$.next(cardp)
}

updatecard(card: Ipost): Observable<any>{
  let UPDATED_URL: string = `${this.BASE_URL}/post/${card.id}.json`
  return this._http.patch<any>(UPDATED_URL,card)
}

setupdatedCard(card: Ipost){
  this.updatecardSub$.next(card)
}

}
