import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemOutpComponent } from './item-outp.component';

describe('ItemOutpComponent', () => {
  let component: ItemOutpComponent;
  let fixture: ComponentFixture<ItemOutpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ItemOutpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ItemOutpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
