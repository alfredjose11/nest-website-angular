import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cybersec } from './cybersec';

describe('Cybersec', () => {
  let component: Cybersec;
  let fixture: ComponentFixture<Cybersec>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cybersec]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cybersec);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
