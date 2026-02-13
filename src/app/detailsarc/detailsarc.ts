import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { APP_DATA } from '../app-data/app-data';

@Component({
  selector: 'app-detailsarc',
  imports: [],
  templateUrl: './detailsarc.html',
  styleUrl: './detailsarc.css',
})
export class Detailsarc {
  post: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.post = APP_DATA.posts.find((p) => p.id.toString() === id);
  }
}
