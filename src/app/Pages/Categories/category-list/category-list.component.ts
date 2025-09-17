import { CategoryService } from 'src/app/services/category.service';
import { Category } from './../../../Shared/Models/Category';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css'],
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = [];
  displayedColumns: string[] = ['id', 'name', 'actions'];

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.LoadCategories();
  }
  LoadCategories() {
    this.categoryService
      .getCategories()
      .subscribe((data) => (this.categories = data));
  }

  deleteCategory(id: number) {
    if (confirm('Are you sure you want to delete this Category?')) {
      this.categoryService
        .deleteCategory(id)
        .subscribe(() => this.LoadCategories());
    }
  }
}
