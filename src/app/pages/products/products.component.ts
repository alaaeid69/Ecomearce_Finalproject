
import { Component, inject, NgModule, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/products/product.service';
import { Iproduct } from '../../shared/iproduct';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { SearchPipe } from '../../shared/pipe/search/search.pipe';
import { FormsModule, NgModel } from '@angular/forms';

import { WishListService } from '../../core/services/wishList/wish-list.service';
import { error } from 'node:console';
import { TranslatePipe } from '@ngx-translate/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [RouterLink , SearchPipe , FormsModule , TranslatePipe , CurrencyPipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  private readonly productService = inject(ProductService)
    private readonly cartService = inject(CartService)
    private readonly toastrService=inject(ToastrService)
    private readonly wishListService=inject(WishListService)
      isWishedList :boolean = false 
prodId:string [] = []
  products :Iproduct[] = [] ;
  searchPorduct:string =""
    wishlistIds = new Set<string>();


  ngOnInit(): void {
      this.getAllProducts()
  }

getAllProducts():void{
  this.productService.getProducts().subscribe({
    next:(res) =>{
      this.products = res.data
      console.log(res.data)
    },
    error:(err) =>{
      console.log(err)
    }
  })
}


addToCart(id:string){
  this.cartService.addProductToCart(id).subscribe({
    next:(res) =>{
      if(res.status ='success'){
        this.toastrService.success( res.message,'Fresh Cart' )
        this.cartService.cartNumber.set(res.numOfCartItems);
        console.log(this.cartService.cartNumber())
      }
      console.log(res)
    },
    error:(err) =>{
      console.log(err)
    }
  })
}
addProdToWishlist(id:string):any{
this.wishListService.addProductToWishList(id).subscribe({
  next:(res) =>{
    if(res.status === 'success'){
    this.toastrService.success(res.message , 'Fresh Cart')
    document.getElementById('heart-custom')?.classList.add('bg-red-700')
    console.log(res)
    }
  },
  error:(err) =>{
    console.log(err)
  }
})
}
addToWishList(id:string){
this.wishListService.addProductToWishList(id).subscribe({
  next:(res) =>{
   this.prodId = res.data 
   this.isWishedList = true 
    console.log(this.prodId , this.isWishedList  , 'add')
 this.toastrService.success('Add to WishList ' , 'Fresh Cart')
  }

})
  }


  removeFromWishList(id:string):void{
    this.wishListService.removeItemFromWishList(id).subscribe({
      next:(res) =>{
       this.prodId = res.data
       this.isWishedList = false 
       console.log(this.prodId , this.isWishedList  , 'remove')
        this.toastrService.success('removed to WishList ' , 'Fresh Cart')

      }
    })
  }

  getloggedWishList():void{
    this.wishListService.getLoggedUserWishList().subscribe({
      next:(res) =>{
      this.prodId = res.data
      this.isWishedList = true
        console.log(this.prodId)
      }
    })
  }

  isInWishlist(productId: string): boolean {
    return this.wishlistIds.has(productId);
  }
}
