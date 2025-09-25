import React from 'react';
import { ShoppingCart, Heart, Share2, Star } from 'lucide-react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import type { Product } from '../types';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isOpen,
  onClose
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Product Image */}
        <div className="aspect-square">
          <img
            src={product.imageURL}
            alt={product.name}
            className="w-full h-full object-cover rounded-lg"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=600';
            }}
          />
        </div>

        {/* Product Details */}
        <div className="space-y-4">
          {/* Category */}
          <div>
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full capitalize">
              {product.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900">
            {product.name}
          </h1>

          {/* Rating (placeholder) */}
          <div className="flex items-center space-x-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="text-sm text-gray-600">(4.8) • 256 reviews</span>
          </div>

          {/* Price */}
          <div className="text-3xl font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </div>

          {/* Stock Status */}
          <div className="flex items-center space-x-2">
            {product.inStock ? (
              <>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-600 font-medium">In Stock</span>
                {product.stock && (
                  <span className="text-sm text-gray-500">
                    ({product.stock} available)
                  </span>
                )}
              </>
            ) : (
              <>
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-red-600 font-medium">Out of Stock</span>
              </>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-4">
            <Button
              className="w-full"
              disabled={!product.inStock}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>

            <div className="flex space-x-3">
              <Button variant="outline" className="flex-1">
                <Heart className="w-5 h-5 mr-2" />
                Wishlist
              </Button>
              <Button variant="outline" className="flex-1">
                <Share2 className="w-5 h-5 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Features */}
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Free shipping</span>
              <span className="font-medium">Orders over $50</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Return policy</span>
              <span className="font-medium">30 days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Warranty</span>
              <span className="font-medium">1 year</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};