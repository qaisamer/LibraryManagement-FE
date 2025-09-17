import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookService } from 'src/app/services/book.service';
import { Book } from 'src/app/Shared/Models/Book';
import { CategoryService } from 'src/app/services/category.service';
import { Category } from 'src/app/Shared/Models/Category';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-book-form',
  templateUrl: './book-form.component.html',
  styleUrls: ['./book-form.component.css'],
})
export class BookFormComponent implements OnInit {
  bookForm!: FormGroup;
  categories: Category[] = [];
  bookId?: number;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private categoryService: CategoryService,
    public router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.bookId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEditMode = !!this.bookId;

    this.bookForm = this.fb.group({
      title: ['', Validators.required],
      author: [''],
      categoryId: [null, Validators.required],
    });

    // Load categories
    this.categoryService.getCategories().subscribe((data) => {
      this.categories = data;
    });

    // Load book if editing
    if (this.isEditMode) {
      this.bookService.getBook(this.bookId!).subscribe((book) => {
        this.bookForm.patchValue({
          title: book.title,
          author: book.author,
          categoryId: book.categoryId,
        });
      });
    }
  }

  onSubmit() {
    if (this.bookForm.invalid) return;

    const bookData: Book = {
      id: this.bookId ?? 0,
      ...this.bookForm.value,
    };

    if (this.isEditMode) {
      this.bookService.updateBook(this.bookId!, bookData).subscribe(() => {
        this.router.navigate(['/books']);
      });
    } else {
      this.bookService.addBook(bookData).subscribe(() => {
        this.router.navigate(['/books']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/books']);
  }
}
