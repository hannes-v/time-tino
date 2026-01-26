import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Loginbar } from './loginbar';

describe('Loginbar', () => {
  let component: Loginbar;
  let fixture: ComponentFixture<Loginbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Loginbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Loginbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
