import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(module => module.HomePage),
    title: 'SABOTZ | Clothing & Supply'
  },
  {
    path: 'collection',
    loadComponent: () => import('./pages/category/category').then(module => module.CategoryPage),
    data: { allProducts: true },
    title: 'All Pieces | SABOTZ'
  },
  {
    path: 'shoes',
    loadComponent: () => import('./pages/shoes/shoes').then(module => module.ShoesPage),
    title: 'Shoes | SABOTZ Clothing & Supply'
  },
  {
    path: 'accessories',
    loadComponent: () => import('./pages/accessories/accessories').then(module => module.AccessoriesPage),
    title: 'Accessories | SABOTZ Clothing & Supply'
  },
  {
    path: 'clothing',
    loadComponent: () => import('./pages/clothing/clothing').then(module => module.ClothingPage),
    title: 'Clothing | SABOTZ Clothing & Supply'
  },
  {
    path: 'categories/:id',
    loadComponent: () => import('./pages/category/category').then(module => module.CategoryPage),
    title: 'Category | SABOTZ Clothing & Supply'
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin').then(module => module.AdminPage),
    title: 'Admin | SABOTZ'
  },
  {
    path: 'products/:slug',
    loadComponent: () => import('./pages/product/product').then(module => module.ProductPage),
    title: 'Product | SABOTZ'
  },
  { path: '**', redirectTo: '' }
];
