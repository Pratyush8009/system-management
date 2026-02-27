import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubsystemDetails } from './subsystem-details';

describe('SubsystemDetails', () => {
  let component: SubsystemDetails;
  let fixture: ComponentFixture<SubsystemDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubsystemDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubsystemDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
