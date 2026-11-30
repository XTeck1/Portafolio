import { Component } from '@angular/core';

interface Proyecto {
  titulo: string;
  descripcion: string;
  tecnologias: string[];
  enlace?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  // TODO: añade aquí tus proyectos reales. Mientras el array esté vacío la
  // sección muestra el estado "En construcción" en lugar de cards de ejemplo.
  // `enlace` es opcional: si un proyecto no tiene demo ni repo, se omite el CTA.
  proyectos: Proyecto[] = [];
}
