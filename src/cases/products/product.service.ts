
import { Repository } from "typeorm";
import { Product } from "./product.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product";
import { UpdateProductDto } from "./dto/update-product";
import { Category } from "../categories/category.entity";

@Injectable()
export class ProductService {

  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>
  ) {}

  findAll(
    categoryId?: string,
    includeInactive: boolean = false
  ): Promise<Product[]> {

    return this.productRepository.find({
      where: {
        ...(!includeInactive && { active: true }),
        ...(categoryId && { category: { id: categoryId } })
      },
      order: { name: 'ASC' },
      relations: { category: true }
    });
  }

  async findOne(id: string): Promise<Product> {

    const product = await this.productRepository.findOne({
      where: { id },
      relations: { category: true }
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado!');
    }

    return product;
  }

  async create(dto: CreateProductDto): Promise<Product> {

    const category = dto.categoryId
      ? await this.getCategory(dto.categoryId)
      : null;

    const product = this.productRepository.create({
      name: dto.name.trim(),
      description: dto.description,
      price: dto.price,
      picture: dto.picture,
      active: dto.active ?? true,
      vegetarian: dto.vegetarian ?? false,
      isNew: dto.isNew ?? false,
      category
    });

    return this.productRepository.save(product);
  }

  async update(id: string, dto: UpdateProductDto): Promise<Product> {

    const product = await this.findOne(id);

    if (dto.name !== undefined) {
      product.name = dto.name.trim();
    }

    if (dto.description !== undefined) {
      product.description = dto.description;
    }

    if (dto.price !== undefined) {
      product.price = dto.price;
    }

    if (dto.picture !== undefined) {
      product.picture = dto.picture;
    }

    if (dto.active !== undefined) {
      product.active = dto.active;
    }

    if (dto.vegetarian !== undefined) {
      product.vegetarian = dto.vegetarian;
    }

    if (dto.isNew !== undefined) {
      product.isNew = dto.isNew;
    }

    if (dto.categoryId !== undefined) {
      product.category = dto.categoryId
        ? await this.getCategory(dto.categoryId)
        : null;
    }

    return this.productRepository.save(product);
  }

  async remove(id: string): Promise<void> {

    const product = await this.findOne(id);

    await this.productRepository.remove(product);
  }

  private async getCategory(id: string): Promise<Category> {

    const category = await this.categoryRepository.findOneBy({
      id
    });

    if (!category) {
      throw new NotFoundException('Categoria não encontrada!');
    }

    return category;
  }

}
