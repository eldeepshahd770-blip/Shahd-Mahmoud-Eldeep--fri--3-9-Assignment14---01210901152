import { Detailsarc } from './detailsarc/detailsarc';
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Notfound } from './notfound/notfound';
import { Whoweare } from './whoweare/whoweare';
import { Blog } from './blog/blog';
import { PrivacyPolicy } from './privacy-policy/privacy-policy';
import { ServiceCondition } from './service-condition/service-condition';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'الرئيسية' },
  { path: 'privacy-policy', component: PrivacyPolicy, title: 'الرئيسية|| سياسة الخصوصية' },
  { path: 'whoweare', component: Whoweare, title: 'من نحن' },
  { path: 'blog', component: Blog, title: 'المدونة' },
  { path: 'blog/:id', component: Detailsarc, title: 'المدونة||  المقال' },
  { path: 'service-condition', component: ServiceCondition, title: 'الرئيسية|| شروط الخدمة' },
  { path: '**', component: Notfound, title: 'الصفحة غير موجودة' },
];
