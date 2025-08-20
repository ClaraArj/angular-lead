import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CopyfileComponent } from './copyfile.component';

describe('CopyfileComponent', () => {
  let component: CopyfileComponent;
  let fixture: ComponentFixture<CopyfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CopyfileComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CopyfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
