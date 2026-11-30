import { TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a Gmail compose link with the configured email', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const link = compiled.querySelector('a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${component.email}`,
    );
    expect(link.getAttribute('target')).toBe('_blank');
  });

  it('should include a mailto fallback link', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const fallback = compiled.querySelector(
      'p a',
    ) as HTMLAnchorElement;
    expect(fallback.getAttribute('href')).toBe(`mailto:${component.email}`);
  });
});
