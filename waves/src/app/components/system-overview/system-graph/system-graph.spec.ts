import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemGraph } from './system-graph';

describe('SystemGraph', () => {
  let component: SystemGraph;
  let fixture: ComponentFixture<SystemGraph>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemGraph]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SystemGraph);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
