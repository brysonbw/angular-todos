import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodosListPage } from './todos-list';

describe('TodosListPage', () => {
  let component: TodosListPage;
  let fixture: ComponentFixture<TodosListPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodosListPage],
    }).compileComponents();

    fixture = TestBed.createComponent(TodosListPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
