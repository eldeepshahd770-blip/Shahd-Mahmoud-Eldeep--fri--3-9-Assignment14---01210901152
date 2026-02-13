import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceCondition } from './service-condition';

describe('ServiceCondition', () => {
  let component: ServiceCondition;
  let fixture: ComponentFixture<ServiceCondition>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceCondition]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceCondition);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
