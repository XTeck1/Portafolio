import { TestBed } from '@angular/core/testing';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a card for each project', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('#proyectos article');
    expect(cards.length).toBe(component.proyectos.length);
    expect(compiled.querySelector('h2')?.textContent).toContain('Proyectos');
  });

  it('should show the work-in-progress state while there are no projects', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(component.proyectos.length).toBe(0);
    expect(compiled.querySelector('#proyectos')?.textContent).toContain('En construcción');
    expect(compiled.querySelectorAll('#proyectos a').length).toBe(0);
  });
});
