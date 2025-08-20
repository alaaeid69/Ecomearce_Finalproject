import { ToastrService } from 'ngx-toastr';
import { Component, inject, OnInit, RESPONSE_INIT } from '@angular/core';
import { WishListService } from '../../core/services/wishList/wish-list.service';

import { CurrencyPipe } from '@angular/common';
import { Iproduct } from '../../shared/iproduct';
import { CartService } from '../../core/services/cart/cart.service';
import { Iwishlist } from '../../shared/iwishlist';
import { TranslatePipe } from '@ngx-translate/core';
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { RouterLink } from '@angular/router';

// --- ANIMATION DEFINITIONS ---
export const itemAnimation = trigger('itemAnimation', [
  transition(':enter', [
    style({ transform: 'scale(0.8)', opacity: 0 }),
    animate('300ms cubic-bezier(0.34, 1.56, 0.64, 1)', style({ transform: 'scale(1)', opacity: 1 }))
  ]),
  transition(':leave', [
    animate('300ms cubic-bezier(0.34, 1.56, 0.64, 1)', style({ transform: 'scale(0.8)', opacity: 0 }))
  ])
]);

export const listAnimation = trigger('listAnimation', [
  transition('* => *', [
    query(':enter', [
      style({ opacity: 0 }),
      stagger(100, [
        animate('300ms', style({ opacity: 1 }))
      ])
    ], { optional: true })
  ])
]);






@Component({
  selector: 'app-wish-list',
  imports: [CurrencyPipe , TranslatePipe , RouterLink],
  templateUrl: './wish-list.component.html',
  styleUrl: './wish-list.component.scss',
   animations: [itemAnimation, listAnimation]
})
export class WishListComponent implements OnInit{

private readonly wishListService = inject(WishListService);
private readonly cartService = inject(CartService);
private readonly toastrService =inject(ToastrService)
Products:Iwishlist[] = []
  isLoading = true; 


ngOnInit(): void {
    this.getProductsWishList()
}
getProductsWishList():void{
this.wishListService.getLoggedUserWishList().subscribe({
  next:(res) =>{
    this.Products = res.data
    console.log(res)
     stockStatus: 'In Stock'
             this.isLoading = false
   
  },
  error:(err) =>{
            this.isLoading = false;

  }
})

}

addToCart(id:string):void{
this.cartService.addProductToCart(id).subscribe({
  next:(res) =>{
   if( res.status ='success'){
     this.toastrService.success(res.message , 'Fresh Cart')
    
    console.log(res)
   }
   
  
  }
})
}

removeItem(id:string):void  {
  this.wishListService.removeItemFromWishList(id).subscribe({
    next:(res) =>{
      if(res.status === 'success'){
      this.Products = this.Products.filter(item => item.id !== id)
      this.toastrService.success(res.message , 'Fresh Cart')
      console.log(res);
      }
    }
  })
}
 
clearWishList(): void{
    this.Products = [];
    this.toastrService.info('Your wishlist has been cleared.', 'Cleared');
  
}
  }

