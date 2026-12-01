import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Book } from '../books/entities/book.entity.js';
import { Customer } from '../customers/entities/customer.entity.js';
import { Order } from './entities/order.entity.js';
import { OrderItem } from '../order-items/entities/order-item.entity.js';
import { Payment } from '../payments/entities/payment.entity.js';
import { CreateOrderDto } from './dto/create-order.dto.js';

@Injectable()
export class OrdersService {
  constructor(private readonly dataSource: DataSource) { }

  async create(dto: CreateOrderDto) {
    return this.dataSource.transaction(async (manager) => {
      // 0. Validasi Customer (Prinsip Consistency)
      const customer = await manager.findOne(Customer, {
        where: { id: dto.customerId },
      });
      if (!customer) {
        throw new NotFoundException(
          `Customer dengan ID ${dto.customerId} tidak ditemukan`,
        );
      }

      let totalAmount = 0;

      // 1. Membuat data order
      const order = manager.create(Order, {
        customerId: dto.customerId,
        orderNumber: `ORD-${Date.now()}`,
        totalAmount: '0',
        status: dto.paymentMethod ? 'paid' : 'pending',
      });
      const savedOrder = await manager.save(order);

      // 2. Memproses setiap buku & mengurangi stok secara atomik
      const savedItems: OrderItem[] = [];

      for (const item of dto.items) {
        const book = await manager.findOne(Book, {
          where: { id: item.bookId },
        });
        if (!book) {
          throw new NotFoundException(
            `Buku dengan ID ${item.bookId} tidak ditemukan`,
          );
        }

        const stockResult = await manager
          .createQueryBuilder()
          .update(Book)
          .set({
            stock: () => '"stock" - :quantity',
          })
          .where('id = :bookId', { bookId: item.bookId })
          .andWhere('stock >= :quantity', { quantity: item.quantity })
          .setParameters({ quantity: item.quantity })
          .execute();

        if (stockResult.affected !== 1) {
          throw new BadRequestException(
            `Stok buku '${book.title}' tidak mencukupi (tersisa: ${book.stock})`,
          );
        }

        const price = Number(book.price);
        const subtotal = price * item.quantity;
        totalAmount += subtotal;

        const orderItem = manager.create(OrderItem, {
          orderId: savedOrder.id,
          bookId: book.id,
          quantity: item.quantity,
          price,
          subtotal,
        });
        const savedOrderItem = await manager.save(orderItem);
        savedItems.push(savedOrderItem);
      }

      // 3. Update totalAmount pada order
      savedOrder.totalAmount = totalAmount.toFixed(2);
      await manager.save(savedOrder);

      // 4. Catat pembayaran jika paymentMethod disertakan
      let savedPayment: Payment | null = null;
      if (dto.paymentMethod) {
        const payment = manager.create(Payment, {
          orderId: savedOrder.id,
          paymentMethod: dto.paymentMethod,
          amount: totalAmount.toFixed(2),
          status: 'paid',
          paidAt: new Date(),
        });
        savedPayment = await manager.save(payment);
      }

      // 5. Kembalikan hasil lengkap
      return {
        message: 'Order berhasil dibuat',
        data: {
          ...savedOrder,
          orderItems: savedItems,
          ...(savedPayment ? { payment: savedPayment } : {}),
        },
      };
    });
  }

  async findAll() {
    return this.dataSource.getRepository(Order).find({
      relations: {
        customer: true,
        orderItems: {
          book: true,
        },
        payment: true,
      },
      order: { createdAt: 'DESC' },
    });
  }
}