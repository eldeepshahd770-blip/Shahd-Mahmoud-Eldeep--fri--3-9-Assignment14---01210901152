import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Detailsarc } from './detailsarc';

describe('Detailsarc', () => {
  let component: Detailsarc;
  let fixture: ComponentFixture<Detailsarc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detailsarc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Detailsarc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
