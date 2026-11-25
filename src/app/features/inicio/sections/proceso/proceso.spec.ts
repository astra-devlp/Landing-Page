import { TestBed } from '@angular/core/testing';
import { Proceso } from './proceso';

describe('Proceso', () => {
  beforeEach(() => localStorage.setItem('astra-lang', 'es'));

  it('pairs every step with its number and what the client receives', () => {
    const fixture = TestBed.createComponent(Proceso);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    const steps = Array.from(element.querySelectorAll('ol > li')).map((li) => [
      li.querySelector('span')?.textContent?.trim(),
      li.querySelector('h3')?.textContent?.trim(),
      li.querySelector('p.text-group-manage')?.textContent?.replace('check_circle', '').trim(),
    ]);

    expect(steps).toEqual([
      ['1', 'Hablamos', 'Diagnóstico sin costo'],
      ['2', 'Te proponemos', 'Propuesta por escrito'],
      ['3', 'Construimos por etapas', 'Avances que puedes usar'],
      ['4', 'Lanzamos y acompañamos', 'Soporte continuo'],
    ]);
  });
});
