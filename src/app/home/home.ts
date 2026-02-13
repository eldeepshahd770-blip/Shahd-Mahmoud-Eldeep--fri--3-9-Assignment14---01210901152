import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_DATA } from '../app-data/app-data';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  allPosts = APP_DATA.posts;
  topThreePosts = this.allPosts.slice(0, 3);
  posttech = this.allPosts.find((item) => item.id === 4);
  posttech11 = this.allPosts.find((item) => item.id === 5);

  selected = this.allPosts.filter((item) => [4, 5, 6].includes(item.id));
}
