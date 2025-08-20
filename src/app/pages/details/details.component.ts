import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../core/services/products/product.service';
import { Iproduct } from '../../shared/iproduct';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';


@Component({
  selector: 'app-details',
 
  imports: [CarouselModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss'
})
export class DetailsComponent implements OnInit{
  private readonly activatedRoute= inject(ActivatedRoute)
  private readonly productService = inject(ProductService)
  prodoctId:any 
  productDetail :Iproduct ={} as Iproduct
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    rtl:true,
    dots: false,
    navSpeed: 700,
    autoplay:true,
    navText: ['', ''],
    items:1,
    nav: false
  }
  
  ngOnInit(): void {
    this.getDetails()
  }
getDetails():void
{
  this.activatedRoute.paramMap.subscribe({
    next:(res)=>{

      this.prodoctId=res.get('id')
      console.log(this.prodoctId)
      this.productService.getSpacificProducts(this.prodoctId).subscribe({
        next:(res) =>{
          this.productDetail = res.data
          console.log(this.productDetail)
        }
      })
    }
   }) 
}
}
