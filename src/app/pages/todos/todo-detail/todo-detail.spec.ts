import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoDetailPage } from './todo-detail';

describe('TodoDetailPage', () => {
  let component: TodoDetailPage;
  let fixture: ComponentFixture<TodoDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoDetailPage],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoDetailPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
