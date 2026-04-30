import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bloggrid } from './bloggrid';

describe('Bloggrid', () => {
  let component: Bloggrid;
  let fixture: ComponentFixture<Bloggrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bloggrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bloggrid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
