import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductosVentaPage } from './productos-venta.page';

describe('ProductosVentaPage', () => {
  let component: ProductosVentaPage;
  let fixture: ComponentFixture<ProductosVentaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductosVentaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
