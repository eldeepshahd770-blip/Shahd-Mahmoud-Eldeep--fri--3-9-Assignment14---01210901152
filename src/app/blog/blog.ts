import { APP_DATA } from './../app-data/app-data';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog',
  imports: [RouterLink, RouterModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  constructor(private route: ActivatedRoute) {}
  all = APP_DATA.posts;
  selected = this.all;
  activecategry = 'all';
  categories = ['all', 'معدات', 'تقنيات', 'بورتريه', 'مناظر طبيعية', 'إضاءة'];
  searchTerm: string = '';
  viewMode: 'grid' | 'list' = 'grid';
  filterByCategory(category: string) {
    this.activecategry = category;

    if (category === 'all') {
      this.selected = this.all;
    } else {
      this.selected = this.all.filter((item) => item.category === category);
    }
  }

  filterArticles() {
    this.selected = this.all.filter((article) =>
      article.title.toLowerCase().includes(this.searchTerm.toLowerCase()),
    );
  }
  onSearch(event: any) {
    this.searchTerm = event.target.value;
    this.filterArticles();
  }

  setView(mode: 'grid' | 'list') {
    this.viewMode = mode;
  }
  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const category = params['category'];
      if (category) {
        this.filterByCategory(category);
      }
    });
  }
}
