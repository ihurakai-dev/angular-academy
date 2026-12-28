/* Contenido curricular editable. Cada módulo contiene lecciones, objetivos y evaluación. */
window.CURRICULUM = [
 {id:'base',level:'Fundamentos',tone:'violet',title:'Preparación y fundamentos web',description:'Comprende cómo funciona la web y prepara las herramientas de trabajo.',modules:[
  {id:'web-platform',title:'Cómo funciona la web',time:'35 min',difficulty:'Inicial',goals:['Distinguir frontend, backend y base de datos','Explicar HTTP, navegador, servidor y JSON','Entender qué resuelve un framework'],lessons:[
   {title:'El navegador y la aplicación web',body:`<p>Una aplicación web se ejecuta en un entorno formado por navegador, red y servidor. El navegador interpreta HTML, CSS y JavaScript; el servidor puede autenticar, aplicar reglas de negocio y consultar datos.</p><h3>Frontend, backend y persistencia</h3><ul><li><b>Frontend:</b> interfaz, navegación, interacción y estado visible.</li><li><b>Backend:</b> reglas de negocio, autorización, validación y acceso a datos.</li><li><b>Base de datos:</b> almacenamiento persistente, normalmente detrás del backend.</li></ul><div class="callout">Angular no debe conectarse directamente a MySQL o PostgreSQL. Normalmente consume una API HTTP publicada por el backend.</div>`},
   {title:'HTTP, JSON y APIs',body:`<p>El frontend envía solicitudes HTTP a endpoints. El servidor responde con un estado HTTP y, con frecuencia, un cuerpo JSON.</p><pre><code>GET /api/products

HTTP/1.1 200 OK
Content-Type: application/json

[{"id":1,"name":"Teclado","price":120}]</code></pre><p>Aprende a reconocer GET, POST, PUT, PATCH y DELETE; los códigos 2xx, 4xx y 5xx; y la diferencia entre autenticación y autorización.</p>`}]},
  {id:'js-core',title:'JavaScript esencial para Angular',time:'2 h 30 min',difficulty:'Inicial',goals:['Usar const y let correctamente','Manipular arrays y objetos','Comprender funciones, módulos y asincronía'],lessons:[
   {title:'Variables, tipos y operadores',body:`<p>Usa <code>const</code> por defecto y <code>let</code> cuando necesites reasignar. Evita <code>var</code> en código moderno. JavaScript es dinámico: el tipo pertenece al valor, no a una declaración fija.</p><pre><code>const title = 'Inventario';
let quantity = 12;
const isActive = true;
quantity += 3;</code></pre><p>Practica string, number, boolean, null, undefined, igualdad estricta (<code>===</code>), operadores lógicos y template literals.</p>`},
   {title:'Funciones y arrow functions',body:`<p>Las funciones encapsulan comportamiento y reciben parámetros. Las arrow functions ofrecen una sintaxis concisa y un comportamiento léxico de <code>this</code>.</p><pre><code>function calculateTotal(price, quantity) {
  return price * quantity;
}

const formatPrice = price => \`S/ \${price.toFixed(2)}\`;</code></pre><p>Una función debe tener una responsabilidad clara y nombres que expliquen su intención.</p>`},
   {title:'Arrays y métodos de transformación',body:`<p>En aplicaciones Angular es habitual transformar colecciones recibidas desde una API.</p><pre><code>const products = [
  { id: 1, name: 'Mouse', stock: 8, price: 45 },
  { id: 2, name: 'Monitor', stock: 0, price: 720 },
  { id: 3, name: 'Teclado', stock: 12, price: 110 }
];

const available = products.filter(p => p.stock > 0);
const names = products.map(p => p.name);
const monitor = products.find(p => p.id === 2);</code></pre><ul><li><code>map</code>: transforma cada elemento.</li><li><code>filter</code>: conserva elementos que cumplen una condición.</li><li><code>find</code>: devuelve el primer elemento coincidente.</li><li><code>reduce</code>: acumula un resultado.</li></ul>`},
   {title:'Objetos, destructuring y spread',body:`<p>Los objetos agrupan datos relacionados. Destructuring extrae propiedades; spread crea una copia superficial y permite combinar estructuras.</p><pre><code>const product = { id: 4, name: 'Webcam', price: 180 };
const { name, price } = product;
const updated = { ...product, price: 160 };
const nextItems = [...products, updated];</code></pre><div class="callout">Spread no realiza una copia profunda. En objetos anidados, las referencias internas pueden seguir compartidas.</div>`},
   {title:'Módulos, promesas y async/await',body:`<p>Los módulos permiten dividir el código mediante <code>export</code> e <code>import</code>. Las promesas representan resultados asíncronos. <code>async/await</code> facilita leer ese flujo.</p><pre><code>export async function loadProducts() {
  const response = await fetch('/api/products');
  if (!response.ok) throw new Error('No se pudieron cargar productos');
  return response.json();
}</code></pre><p>En Angular aprenderás a usar HttpClient y RxJS para operaciones HTTP; fetch aquí sirve para entender la asincronía.</p>`}]},
  {id:'ts-core',title:'TypeScript desde cero',time:'3 h',difficulty:'Inicial',goals:['Declarar tipos e inferencia','Modelar datos con interface y type','Usar uniones, narrowing y funciones tipadas'],lessons:[
   {title:'Tipos primitivos e inferencia',body:`<p>TypeScript es un comprobador estático para JavaScript. Añade información de tipos y detecta incompatibilidades antes de ejecutar el programa.</p><pre><code>const courseName: string = 'Angular';
let lessonCount: number = 12;
const isPublished: boolean = true;

// Inferencia: TypeScript deduce string
const framework = 'Angular';</code></pre><p>No anotes cada variable por costumbre: permite que el compilador infiera cuando el tipo es evidente.</p>`},
   {title:'Objetos, interfaces y propiedades opcionales',body:`<p>Una interfaz describe la forma de un objeto. Las propiedades opcionales se marcan con <code>?</code>.</p><pre><code>interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
  stock: number;
}

const product: Product = {
  id: 1, name: 'Mouse', price: 45, stock: 8
};</code></pre><p>Usa interfaces para contratos de datos compartidos y nombres de dominio claros.</p>`},
   {title:'Uniones, narrowing y null safety',body:`<p>Una unión permite más de un tipo. El narrowing reduce esa unión mediante comprobaciones.</p><pre><code>type ApiState = 'idle' | 'loading' | 'success' | 'error';

function showMessage(state: ApiState) {
  if (state === 'success') return 'Datos listos';
  if (state === 'error') return 'Ocurrió un error';
  return 'Esperando...';
}

function printId(id: string | number) {
  if (typeof id === 'string') return id.toUpperCase();
  return id.toFixed(0);
}</code></pre>`},
   {title:'Funciones, clases y genéricos',body:`<p>Tipa parámetros y retornos. Los genéricos permiten reutilizar lógica conservando el tipo concreto.</p><pre><code>function identity<T>(value: T): T {
  return value;
}

const productId = identity<number>(42);
const label = identity('Angular');</code></pre><p>Aprende también clases, modificadores de acceso, composición, type aliases y utility types como <code>Pick</code>, <code>Omit</code> y <code>Partial</code>.</p>`}]}
 ]},
 {id:'angular-basic',level:'Básico',tone:'blue',title:'Angular esencial',description:'Construye aplicaciones con componentes, templates, servicios y navegación.',modules:[
  {id:'angular-setup',title:'Angular CLI y estructura del proyecto',time:'50 min',difficulty:'Básico',goals:['Crear y ejecutar un proyecto Angular','Reconocer la estructura src/app','Usar CLI y scripts de desarrollo'],lessons:[
   {title:'Qué es Angular y cómo iniciar',body:`<p>Angular es un framework web mantenido por Google. Integra componentes, templates, inyección de dependencias, routing, formularios, HTTP y herramientas de desarrollo.</p><pre><code>node --version
npm --version
npm install -g @angular/cli
ng new inventory-academy
cd inventory-academy
ng serve --open</code></pre><p>Consulta siempre la guía oficial para requisitos de Node y compatibilidad de versiones antes de actualizar herramientas.</p>`},
   {title:'Anatomía de un proyecto',body:`<ul><li><code>src/</code>: código fuente.</li><li><code>src/app/</code>: componentes, rutas y lógica de aplicación.</li><li><code>public/</code> o assets: recursos estáticos, según configuración.</li><li><code>angular.json</code>: configuración del workspace y builder.</li><li><code>package.json</code>: scripts y dependencias.</li><li><code>tsconfig.json</code>: opciones del compilador TypeScript.</li></ul><p>Identifica los archivos generados por tu versión del CLI; la estructura puede cambiar entre versiones.</p>`}]},
  {id:'components',title:'Componentes y templates',time:'2 h',difficulty:'Básico',goals:['Crear componentes standalone','Entender metadata y templates','Aplicar binding y eventos'],lessons:[
   {title:'Anatomía de un componente',body:`<p>Un componente encapsula una parte de la interfaz. Tiene una clase TypeScript, un template y estilos. En Angular moderno los componentes son standalone por defecto.</p><pre><code>import { Component } from '@angular/core';

@Component({
  selector: 'app-product-card',
  standalone: true,
  template: \`<article><h2>{{ name }}</h2></article>\`,
  styles: [\`article { padding: 1rem; }\`]
})
export class ProductCardComponent {
  name = 'Teclado mecánico';
}</code></pre><p>En Angular 19+ standalone es el valor predeterminado; en proyectos antiguos puedes encontrar NgModules.</p>`},
   {title:'Interpolación, property binding y eventos',body:`<p>Angular conecta el estado de la clase con la vista mediante distintos bindings.</p><pre><code>&lt;h1&gt;{{ pageTitle }}&lt;/h1&gt;
&lt;img [src]="imageUrl" [alt]="imageAlt"&gt;
&lt;button (click)="addToCart()"&gt;Agregar&lt;/button&gt;
&lt;input [value]="query" (input)="updateQuery($event)"&gt;</code></pre><p>Interpolación muestra valores; property binding establece propiedades; event binding escucha eventos del DOM.</p>`},
   {title:'Control flow: @if, @for y @switch',body:`<p>La sintaxis integrada de control flow permite condicionar y repetir contenido.</p><pre><code>@if (products.length > 0) {
  @for (product of products; track product.id) {
    &lt;app-product-card [product]="product" /&gt;
  }
} @else {
  &lt;p&gt;No hay productos.&lt;/p&gt;
}</code></pre><p>Usa una clave estable en <code>track</code> para que Angular identifique cada elemento eficientemente.</p>`},
   {title:'Inputs, outputs y composición',body:`<p>Los componentes se comunican mediante contratos explícitos. Un componente padre entrega datos a un hijo y el hijo emite eventos de intención.</p><pre><code>// Hijo (API moderna)
import { Component, input, output } from '@angular/core';

@Component({ selector: 'app-product-row', template: \`
  &lt;button (click)="selected.emit(product().id)"&gt;
    {{ product().name }}
  &lt;/button&gt;
\` })
export class ProductRowComponent {
  product = input.required<Product>();
  selected = output<number>();
}</code></pre><p>También encontrarás <code>@Input</code> y <code>@Output</code> en código existente. Aprende a reconocer ambas APIs.</p>`}]},
  {id:'templates',title:'Pipes, directivas y estilos',time:'1 h 30 min',difficulty:'Básico',goals:['Formatear datos con pipes','Entender directivas','Organizar estilos por componente'],lessons:[
   {title:'Pipes y formato de datos',body:`<p>Los pipes transforman valores para mostrarlos. Angular incluye pipes para fechas, moneda, porcentajes, JSON y más.</p><pre><code>{{ product.price | currency:'PEN':'symbol':'1.2-2' }}
{{ createdAt | date:'mediumDate' }}
{{ completion | percent }}</code></pre><p>Formatea en la vista; conserva los datos de dominio en un formato apropiado para la lógica.</p>`},
   {title:'Directivas y estilos encapsulados',body:`<p>Las directivas añaden comportamiento a elementos. Los estilos de componente están encapsulados por defecto con el mecanismo de Angular. Evita estilos globales indiscriminados y define tokens de diseño reutilizables.</p><pre><code>&lt;button [disabled]="isSaving" class="primary-action"&gt;
  {{ isSaving ? 'Guardando...' : 'Guardar' }}
&lt;/button&gt;</code></pre>`}]},
  {id:'services-di',title:'Servicios e inyección de dependencias',time:'1 h 40 min',difficulty:'Básico',goals:['Separar lógica de UI','Crear servicios inyectables','Comprender providers y scopes'],lessons:[
   {title:'Qué problema resuelve un servicio',body:`<p>Un servicio encapsula lógica reutilizable: acceso a datos, reglas compartidas, notificaciones o estado. El componente debe concentrarse en presentar y coordinar la interacción.</p><pre><code>import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProductCatalogService {
  private products = ['Mouse', 'Teclado'];
  getAll() { return this.products; }
}</code></pre>`},
   {title:'Inyección con inject()',body:`<p>La inyección de dependencias entrega a una clase las dependencias que necesita. Angular moderno permite usar <code>inject()</code> en contextos de inyección.</p><pre><code>import { Component, inject } from '@angular/core';

@Component({ selector: 'app-catalog', template: \`...\` })
export class CatalogComponent {
  private catalog = inject(ProductCatalogService);
  products = this.catalog.getAll();
}</code></pre><p>También existe la inyección por constructor, muy común en bases de código existentes.</p>`}]},
  {id:'routing-basic',title:'Navegación y Angular Router',time:'1 h 30 min',difficulty:'Básico',goals:['Configurar rutas','Usar routerLink y router-outlet','Leer parámetros de ruta'],lessons:[
   {title:'Rutas y outlet',body:`<p>El Router muestra componentes según la URL sin recargar toda la página. Las rutas relacionan paths con componentes; <code>router-outlet</code> es el espacio donde se renderiza la vista.</p><pre><code>import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', loadComponent: () =>
      import('./products/products.page').then(m => m.ProductsPage) },
  { path: '**', redirectTo: 'products' }
];</code></pre>`},
   {title:'Links, parámetros y navegación',body:`<pre><code>&lt;a routerLink="/products"&gt;Productos&lt;/a&gt;
&lt;a [routerLink]="['/products', product.id]"&gt;Ver detalle&lt;/a&gt;</code></pre><p>Usa parámetros de ruta para identificar recursos y query params para filtros, ordenamiento o paginación que deban poder compartirse mediante URL.</p>`}]}
 ]},
 {id:'angular-intermediate',level:'Intermedio',tone:'cyan',title:'Angular para aplicaciones reales',description:'Formularios, APIs, estado, RxJS, autenticación y pruebas.',modules:[
  {id:'reactive-forms',title:'Formularios reactivos y validación',time:'2 h',difficulty:'Intermedio',goals:['Construir formularios tipados','Aplicar validaciones síncronas y asíncronas','Mostrar errores accesibles'],lessons:[
   {title:'Reactive Forms',body:`<p>Reactive Forms modela el formulario explícitamente en TypeScript. Es una opción robusta para formularios complejos y dinámicos.</p><pre><code>import { FormControl, FormGroup, Validators } from '@angular/forms';

form = new FormGroup({
  name: new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(3)]
  }),
  price: new FormControl(0, {
    nonNullable: true,
    validators: [Validators.min(0.01)]
  })
});</code></pre>`},
   {title:'Validación, errores y UX',body:`<p>Valida en cliente para mejorar la experiencia, pero nunca confíes solo en el frontend: el backend debe validar de nuevo. Muestra mensajes asociados al campo, estados touched/dirty y evita enviar formularios inválidos.</p><pre><code>if (this.form.invalid) {
  this.form.markAllAsTouched();
  return;
}
this.saveProduct(this.form.getRawValue());</code></pre>`}]},
  {id:'http-api',title:'HTTP Client y consumo de APIs REST',time:'2 h 30 min',difficulty:'Intermedio',goals:['Configurar provideHttpClient','Crear servicios tipados','Manejar loading, errores y cancelación'],lessons:[
   {title:'Configurar HttpClient',body:`<p>HttpClient es la API oficial de Angular para solicitudes HTTP. Configúrala en los providers de la aplicación.</p><pre><code>import { provideHttpClient } from '@angular/common/http';

export const appConfig = {
  providers: [provideHttpClient()]
};</code></pre><p>La URL base suele centralizarse mediante configuración por entorno o una capa de configuración apropiada.</p>`},
   {title:'Servicio de API tipado',body:`<pre><code>import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductsApi {
  private http = inject(HttpClient);
  private readonly url = '/api/products';

  list(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url);
  }

  create(payload: CreateProduct): Observable<Product> {
    return this.http.post<Product>(this.url, payload);
  }
}</code></pre><div class="callout">El tipo genérico de HttpClient describe lo que esperas recibir; no valida el JSON en tiempo de ejecución. Para datos externos críticos, considera validación de esquema.</div>`},
   {title:'Estados de carga y errores',body:`<p>Una interfaz robusta distingue loading, success, empty y error. No conviertas todos los fallos en una lista vacía: eso oculta problemas y confunde al usuario.</p><pre><code>this.productsApi.list().subscribe({
  next: products => this.products.set(products),
  error: error => this.errorMessage.set('No se pudo cargar el catálogo')
});</code></pre><p>En aplicaciones complejas, considera un estado explícito y patrones de manejo de errores consistentes.</p>`}]},
  {id:'rxjs',title:'RxJS y programación reactiva',time:'2 h 30 min',difficulty:'Intermedio',goals:['Entender Observable y Subscription','Usar operadores comunes','Evitar fugas de memoria'],lessons:[
   {title:'Observable vs Promise',body:`<p>Una Promise representa un resultado asíncrono único. Un Observable puede emitir múltiples valores a lo largo del tiempo y permite composición, cancelación por unsubscribe y operadores.</p><pre><code>import { of } from 'rxjs';
import { map, filter } from 'rxjs/operators';

of(1, 2, 3, 4).pipe(
  filter(value => value % 2 === 0),
  map(value => value * 10)
).subscribe(console.log); // 20, 40</code></pre>`},
   {title:'Operadores que debes conocer',body:`<ul><li><code>map</code>: transforma emisiones.</li><li><code>filter</code>: filtra emisiones.</li><li><code>tap</code>: efectos secundarios de depuración.</li><li><code>switchMap</code>: cambia a un observable interno y cancela el anterior.</li><li><code>debounceTime</code>: espera una pausa antes de emitir.</li><li><code>catchError</code>: recupera o transforma errores.</li><li><code>combineLatest</code>: combina últimos valores.</li></ul><p>Para búsqueda predictiva, <code>debounceTime</code> + <code>distinctUntilChanged</code> + <code>switchMap</code> es un patrón frecuente.</p>`},
   {title:'Gestión de suscripciones',body:`<p>Prefiere el consumo declarativo en templates con <code>async</code> pipe o las APIs de interop como <code>takeUntilDestroyed</code> cuando te suscribas imperativamente. No dejes suscripciones vivas sin una estrategia de ciclo de vida.</p><pre><code>this.searchControl.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap(term => this.api.search(term)),
  takeUntilDestroyed()
).subscribe(results => this.results.set(results));</code></pre>`}]},
  {id:'signals',title:'Signals y gestión de estado',time:'2 h',difficulty:'Intermedio',goals:['Crear signal y computed','Entender effect y sus límites','Elegir entre Signals y RxJS'],lessons:[
   {title:'signal y computed',body:`<p>Signals representa valores reactivos que Angular puede rastrear. <code>computed</code> deriva valores de otras señales.</p><pre><code>import { signal, computed } from '@angular/core';

const quantity = signal(2);
const unitPrice = signal(50);
const total = computed(() => quantity() * unitPrice());

quantity.set(3);
console.log(total()); // 150</code></pre>`},
   {title:'effect y decisiones de estado',body:`<p>Usa <code>effect</code> para sincronizar con sistemas externos cuando sea apropiado, no como sustituto de <code>computed</code> ni para encadenar estado derivado. Mantén una fuente de verdad clara.</p><p>Signals y RxJS no son rivales: Signals funciona muy bien para estado síncrono de UI; RxJS es potente para flujos asíncronos, eventos y composición temporal.</p>`}]},
  {id:'auth-security',title:'Autenticación, autorización y seguridad',time:'2 h 30 min',difficulty:'Intermedio',goals:['Comprender sesiones y tokens','Aplicar guards e interceptors','Evitar secretos y confiar en el backend'],lessons:[
   {title:'Flujo de autenticación',body:`<p>El frontend presenta formularios y conserva el estado de sesión necesario para la experiencia. La autenticación real y la autorización deben verificarse en el backend en cada operación protegida.</p><p>Aprende las diferencias entre cookies de sesión, cookies HttpOnly/Secure/SameSite y bearer tokens. No almacenes secretos de servidor en el bundle frontend.</p>`},
   {title:'Guards e interceptors',body:`<p>Los guards controlan la navegación desde el cliente y los interceptors permiten modificar solicitudes/respuestas HTTP, por ejemplo para adjuntar credenciales o normalizar errores.</p><div class="callout">Un guard no es una barrera de seguridad. Un usuario puede manipular el navegador o llamar directamente a la API. El backend debe aplicar permisos.</div><pre><code>export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated() || router.createUrlTree(['/login']);
};</code></pre>`}]},
  {id:'testing',title:'Testing de componentes y servicios',time:'2 h',difficulty:'Intermedio',goals:['Escribir pruebas unitarias','Probar servicios HTTP','Verificar interacciones de componentes'],lessons:[
   {title:'Estrategia de pruebas',body:`<p>Prueba comportamiento observable, no detalles internos frágiles. Separa pruebas unitarias de funciones/servicios, pruebas de componentes y pruebas end-to-end de flujos críticos.</p><p>Usa las herramientas de testing soportadas por la versión y configuración de tu proyecto Angular. Comprueba el runner configurado por Angular CLI antes de copiar recetas antiguas.</p>`},
   {title:'Pruebas de HTTP y componentes',body:`<p>Para servicios HTTP, usa los proveedores de testing de HttpClient y verifica método, URL, payload y respuesta simulada. Para componentes, verifica lo que el usuario ve y hace.</p><pre><code>// Esquema conceptual de una prueba
it('debería mostrar el nombre del producto', () => {
  // Arrange: preparar componente y datos
  // Act: ejecutar la interacción necesaria
  // Assert: comprobar el resultado visible
});</code></pre>`}]}
 ]},
 {id:'angular-advanced',level:'Avanzado',tone:'orange',title:'Angular avanzado y arquitectura',description:'Diseña aplicaciones mantenibles, rápidas, seguras y listas para producción.',modules:[
  {id:'architecture',title:'Arquitectura por funcionalidades',time:'3 h',difficulty:'Avanzado',goals:['Organizar por dominio/feature','Separar UI, aplicación e infraestructura','Definir límites y contratos'],lessons:[
   {title:'Feature-first y límites de responsabilidad',body:`<p>Organiza por funcionalidades de negocio en lugar de crear carpetas globales gigantes de componentes, servicios y modelos. Mantén límites claros entre presentación, casos de uso y acceso a infraestructura.</p><pre><code>src/app/
  core/             # capacidades singleton transversales
  shared/           # UI reutilizable sin reglas de negocio
  features/
    products/
      data-access/  # API, repositorios, DTOs
      feature-list/ # página y coordinación
      ui/           # componentes de presentación
      models/       # tipos del dominio
    orders/
  app.routes.ts</code></pre><p>Adapta la estructura al tamaño del proyecto. No crees capas por moda: cada abstracción debe resolver una necesidad.</p>`},
   {title:'SOLID, composición y patrones',body:`<p>Aplica SOLID con criterio: responsabilidad única, dependencias hacia abstracciones cuando aporten flexibilidad, composición sobre jerarquías profundas y contratos pequeños.</p><p>Patrones útiles: facade para simplificar subsistemas, adapter para integrar APIs externas, repository cuando aísla una fuente de datos y state machine para flujos complejos.</p><div class="callout">Arquitectura senior no significa más carpetas. Significa decisiones explícitas, límites comprensibles y coste de cambio controlado.</div>`}]},
  {id:'performance',title:'Rendimiento y optimización',time:'2 h 30 min',difficulty:'Avanzado',goals:['Medir antes de optimizar','Aplicar lazy loading','Reducir trabajo de renderizado y bundle'],lessons:[
   {title:'Lazy loading y división de bundles',body:`<p>Carga funcionalidades cuando se necesitan mediante rutas lazy. Esto reduce el código inicial y mejora la experiencia en aplicaciones grandes.</p><pre><code>{
  path: 'reports',
  loadChildren: () => import('./reports/reports.routes')
    .then(m => m.REPORT_ROUTES)
}</code></pre>`},
   {title:'Change detection, listas y profiling',body:`<p>Usa tracking estable en listas, evita cálculos costosos repetidos en templates, revisa imágenes y dependencias y mide con Angular DevTools y herramientas del navegador.</p><p>Signals, OnPush, virtual scrolling y memoización pueden ayudar, pero deben responder a mediciones y necesidades reales.</p>`}]},
  {id:'ssr',title:'SSR, SSG e hidratación',time:'2 h',difficulty:'Avanzado',goals:['Distinguir CSR, SSR y prerender','Conocer restricciones del entorno servidor','Elegir estrategia por ruta'],lessons:[
   {title:'Modelos de renderizado',body:`<p>CSR renderiza en el navegador. SSR genera HTML en servidor por solicitud. SSG/prerender genera páginas durante el build. Angular permite estrategias híbridas por ruta.</p><p>Elige según SEO, contenido público, personalización, coste operativo y complejidad. Un panel privado puede tener necesidades distintas de una landing pública.</p>`},
   {title:'Hidratación y código compatible',body:`<p>La hidratación reutiliza el HTML renderizado para conectar el comportamiento cliente. Evita depender de APIs del navegador durante ejecución en servidor y cuida que el HTML inicial sea consistente.</p><p>Revisa el estado de soporte y recomendaciones en la documentación de la versión Angular elegida.</p>`}]},
  {id:'quality',title:'Accesibilidad, seguridad y calidad',time:'2 h 30 min',difficulty:'Avanzado',goals:['Aplicar fundamentos WCAG','Prevenir riesgos comunes frontend','Definir estándares de calidad'],lessons:[
   {title:'Accesibilidad práctica',body:`<p>Usa HTML semántico, etiquetas asociadas a inputs, foco visible, navegación por teclado, contraste suficiente y mensajes de error comprensibles. No dependas solo del color para comunicar estados.</p><p>Prueba flujos con teclado y lector de pantalla. Accesibilidad se diseña desde el inicio, no se añade al final.</p>`},
   {title:'Seguridad frontend',body:`<p>Evita insertar HTML no confiable, entiende XSS y la sanitización de Angular, protege flujos de autenticación, no expongas claves privadas y configura CSP/CORS/CSRF de forma coherente con el backend.</p><p>CORS no es autenticación. Ocultar botones no equivale a autorización. Los permisos deben validarse en el servidor.</p>`}]},
  {id:'delivery',title:'Build, CI/CD y despliegue',time:'2 h',difficulty:'Avanzado',goals:['Crear build de producción','Configurar validaciones automatizadas','Desplegar una SPA estática'],lessons:[
   {title:'Build y configuración',body:`<p>Revisa scripts, presupuestos de bundle, configuración de producción y variables públicas. Todo valor incluido en el bundle puede ser inspeccionado por el usuario.</p><pre><code>ng build
# Revisa el output indicado por Angular CLI
# Ejecuta pruebas y lint según scripts del proyecto</code></pre>`},
   {title:'Pipeline de calidad',body:`<p>Un pipeline básico instala dependencias de forma reproducible, ejecuta comprobaciones, pruebas y build. Protege ramas y revisa cambios antes de desplegar.</p><pre><code>npm ci
npm run test -- --watch=false
npm run build</code></pre><p>Los comandos concretos dependen de los scripts y runner configurados en tu repositorio.</p>`}]}
 ]}
];

window.ASSESSMENTS = [
 {id:'foundations',title:'Fundamentos web y TypeScript',level:'Fundamentos',questions:[
  {q:'¿Qué responsabilidad corresponde principalmente al backend?',a:['Pintar botones y estilos','Aplicar reglas de negocio y autorizar operaciones','Definir el color de los componentes'],correct:1,why:'El backend aplica reglas de negocio, permisos y acceso a datos.'},
  {q:'¿Qué hace TypeScript?',a:['Sustituye el navegador','Añade comprobación estática de tipos a JavaScript','Convierte CSS en HTML'],correct:1,why:'TypeScript comprueba tipos antes de ejecutar y luego se transforma a JavaScript.'},
  {q:'¿Qué método crea un nuevo array transformando cada elemento?',a:['filter','find','map'],correct:2,why:'map transforma cada elemento y devuelve un nuevo array.'},
  {q:'¿Qué expresa la propiedad description?: string?',a:['Es obligatoria y puede ser null','Es opcional y, si existe, es string','Siempre es un array'],correct:1,why:'El signo ? indica que la propiedad puede omitirse.'},
  {q:'¿Qué significa Product[]?',a:['Un array de Product','Una función Product','Un producto opcional'],correct:0,why:'La notación [] indica un array cuyos elementos son Product.'}
 ]},
 {id:'angular-core',title:'Angular básico',level:'Básico',questions:[
  {q:'¿Cuál es el bloque fundamental de UI en Angular?',a:['Un componente','Una tabla SQL','Un archivo CSS'],correct:0,why:'La aplicación se organiza como un árbol de componentes.'},
  {q:'¿Qué binding escucha un evento click?',a:['[value]','(click)','{{ click }}'],correct:1,why:'Los paréntesis representan event binding.'},
  {q:'¿Qué directiva integrada repite una colección en templates modernos?',a:['@for','@repeat','@each'],correct:0,why:'@for permite iterar colecciones y requiere una expresión track.'},
  {q:'¿Qué responsabilidad suele tener un servicio?',a:['Solo estilos','Lógica reutilizable y acceso a datos','Reemplazar el router'],correct:1,why:'Los servicios separan responsabilidades y pueden inyectarse.'},
  {q:'¿Para qué sirve RouterOutlet?',a:['Mostrar el componente asociado a la ruta activa','Enviar correos','Validar contraseñas'],correct:0,why:'Es el punto de inserción de la vista de la ruta.'}
 ]},
 {id:'angular-pro',title:'Angular intermedio y avanzado',level:'Profesional',questions:[
  {q:'¿Qué operador RxJS suele ser apropiado para cancelar búsquedas anteriores al escribir?',a:['switchMap','concat','reduce'],correct:0,why:'switchMap cambia al observable más reciente y desuscribe el anterior.'},
  {q:'¿Qué aporta computed() en Signals?',a:['Una ruta','Un valor derivado reactivo','Una solicitud HTTP'],correct:1,why:'computed crea una señal derivada de otras señales.'},
  {q:'¿Un route guard protege por sí solo los datos del backend?',a:['Sí, siempre','No, el backend debe autorizar cada operación','Solo en producción'],correct:1,why:'Los guards mejoran navegación/UX, pero no son una frontera de seguridad.'},
  {q:'¿Qué beneficio aporta lazy loading?',a:['Carga funcionalidades bajo demanda','Elimina TypeScript','Evita todas las pruebas'],correct:0,why:'Divide el código y difiere la carga de rutas o funcionalidades.'},
  {q:'¿Qué debe guiar una optimización de rendimiento?',a:['Mediciones y perfilado','Añadir más abstracciones','Cambiar todo a cualquier librería'],correct:0,why:'Mide primero para identificar cuellos de botella reales.'}
 ]}
];

window.PROJECTS = [
 {id:'inventory',stage:'Básico → Intermedio',title:'Sistema de inventario',description:'Construye una aplicación para administrar productos, categorías y existencias.',tags:['CRUD','Routing','Forms','HTTP'],steps:['Crear catálogo local tipado','Diseñar lista, detalle y formulario','Añadir filtros, búsqueda y paginación','Conectar API REST','Implementar validación y errores','Añadir pruebas y documentación'],deliverable:'Aplicación de inventario con operaciones CRUD y documentación de API.'},
 {id:'admin',stage:'Intermedio',title:'Panel administrativo',description:'Un dashboard con usuarios, roles, indicadores y vistas protegidas.',tags:['Auth','Guards','Signals','Charts'],steps:['Crear layout responsive','Diseñar dashboard y widgets','Implementar autenticación con backend de prueba','Añadir guards y permisos visuales','Crear gestión de usuarios','Probar estados y accesibilidad'],deliverable:'Panel administrativo con navegación, estados y flujos de usuario.'},
 {id:'enterprise',stage:'Avanzado',title:'Plataforma empresarial modular',description:'Diseña una aplicación escalable preparada para trabajo en equipo.',tags:['Architecture','Testing','SSR','CI/CD'],steps:['Definir dominios y límites de features','Diseñar contratos y capas de datos','Implementar lazy loading','Añadir testing por capas','Auditar rendimiento y accesibilidad','Configurar pipeline y despliegue'],deliverable:'Frontend modular, probado, documentado y desplegable.'}
];
