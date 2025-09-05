import { ChangeDetectionStrategy, Component, signal, inject, OnInit } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { GoalCardComponent } from '../../components/goal-card/goal-card.component';
import { ProductCarComponent } from '../../components/product-car/product-car.component';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../../../core/services/products.service';
import { ProductCard } from '../../../../core/models/product-card.model';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, CarouselModule, GoalCardComponent, ProductCarComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent implements OnInit {
  private productsService = inject(ProductsService);

  products = signal<any[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  selectedProduct = signal<any>(null);
  currentSlide = signal(0);
  maxSlide = signal(0);
  itemsPerView = signal(3);

  responsiveOptions = [
    {
      breakpoint: '1224px',
      numVisible: 3,
      numScroll: 1
    },
    {
      breakpoint: '1024px',
      numVisible: 2,
      numScroll: 1
    },
    {
      breakpoint: '768px',
      numVisible: 1,
      numScroll: 1
    }
  ];

  ngOnInit(): void {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.productsService.getProductCards().subscribe({
      next: (response) => {
        const apiProducts = response.listCard.map((product: ProductCard, index: number) => ({
          type: 'product',
          name: product.nameProduct,
          number: parseInt(product.numberProduct),
          balance: parseInt(product.balanceProduct),
          detaild: product.detaildProduct,
          logo: 'assets/icons/happy.svg',
          borderColor: this.getBorderColorByIndex(index),
          isLastItem: false,
          isSelected: false
        }));

        const addProductCard = {
          type: 'extra',
          label: 'Agregar Producto',
          isLastItem: true,
          borderColor: 'amber-500'
        };

        this.products.set([...apiProducts, addProductCard]);
        this.updateCarouselSettings();
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.error.set('Error al cargar los productos');
        this.loading.set(false);
      }
    });
  }

  private getBorderColorByIndex(index: number): string {
    const colors = ['amber-500', 'blue-500', 'green-500', 'purple-500', 'red-500'];
    return colors[index % colors.length];
  }

  onProductSelection(product: any, isSelected: boolean): void {
    if (isSelected) {
      // Deseleccionar todos los productos primero
      const updatedProducts = this.products().map(p => ({
        ...p,
        isSelected: false
      }));

      // Seleccionar solo el producto actual
      const productIndex = updatedProducts.findIndex(p => p.name === product.name);
      if (productIndex !== -1) {
        updatedProducts[productIndex].isSelected = true;
        this.selectedProduct.set(updatedProducts[productIndex]);
      }

      this.products.set(updatedProducts);
    } else {
      // Deseleccionar el producto
      this.selectedProduct.set(null);
      const updatedProducts = this.products().map(p => ({
        ...p,
        isSelected: false
      }));
      this.products.set(updatedProducts);
    }
  }

  onAssociateProduct(): void {
    const selected = this.selectedProduct();
    if (selected) {
      alert(`Se seleccionó el producto: ${selected.name}`);
    }
  }

  nextSlide(): void {
    const current = this.currentSlide();
    const max = this.maxSlide();
    if (current < max) {
      this.currentSlide.set(current + 1);
    }
  }

  previousSlide(): void {
    const current = this.currentSlide();
    if (current > 0) {
      this.currentSlide.set(current - 1);
    }
  }

  private updateCarouselSettings(): void {
    const products = this.products();
    const totalItems = products.length;

    // Calcular items por vista según el tamaño de pantalla
    if (window.innerWidth <= 560) {
      this.itemsPerView.set(1);
    } else if (window.innerWidth <= 768) {
      this.itemsPerView.set(2);
    } else {
      this.itemsPerView.set(3);
    }

    // Calcular máximo slide
    const maxSlides = Math.max(0, totalItems - this.itemsPerView());
    this.maxSlide.set(maxSlides);
  }


}
