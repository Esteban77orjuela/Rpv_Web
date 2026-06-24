// Prueba que cn() junta clases de Tailwind sin duplicar
import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn() — Utilidad de clases CSS', () => {
  it('combina clases simples', () => {
    expect(cn('text-white', 'bg-black')).toBe('text-white bg-black');
  });

  it('elimina duplicados de Tailwind (merge inteligente)', () => {
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
  });

  it('maneja valores condicionales (falsy)', () => {
    const showHidden = false;
    expect(cn('base', showHidden && 'hidden', 'extra')).toBe('base extra');
  });

  it('maneja undefined y null sin errores', () => {
    expect(cn('base', undefined, null, 'extra')).toBe('base extra');
  });

  it('retorna string vacío si no hay inputs', () => {
    expect(cn()).toBe('');
  });

  it('maneja objetos condicionales', () => {
    expect(cn('base', { 'text-red-500': true, 'text-blue-500': false })).toBe('base text-red-500');
  });
});
