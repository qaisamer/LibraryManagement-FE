import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from 'src/app/services/category.service';

@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.css'],
})
export class CategoryFormComponent implements OnInit {
  categoryForm!: FormGroup;
  categoryId?: number;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialize form
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
    });

    // Check if we are in "edit mode"
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.categoryId = +id;
        this.loadCategory(this.categoryId);
      }
    });
  }

  loadCategory(id: number) {
    this.categoryService.getCategory(id).subscribe((category) => {
      this.categoryForm.patchValue({ name: category.name });
    });
  }

  onSubmit() {
    if (this.categoryForm.invalid) return;

    const formValue = this.categoryForm.value;

    if (this.isEditMode && this.categoryId) {
      this.categoryService
        .updateCategory(this.categoryId, formValue)
        .subscribe(() => {
          alert('Category updated successfully');
          this.router.navigate(['/categories']);
        });
    } else {
      this.categoryService.addCategory(formValue).subscribe(() => {
        alert('Category added successfully');
        this.router.navigate(['/categories']);
      });
    }
  }
}
