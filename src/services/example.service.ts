import { IExample } from '../models/example.model';
import { exampleRepository } from '../repositories/example.repository';
import { AppError } from '../utils/AppError';

class ExampleService {
  async findAll(): Promise<IExample[]> {
    return await exampleRepository.findAll();
  }

  async findById(id: string): Promise<IExample | null> {
    return await exampleRepository.findById(id);
  }

  async create(data: Partial<IExample>): Promise<IExample> {
    const existingExample = await exampleRepository.findByEmail(data.email!);
    if (existingExample) {
      throw new AppError('Email already exists', 409);
    }

    return await exampleRepository.create(data);
  }

  async update(id: string, data: Partial<IExample>): Promise<IExample | null> {
    if (data.email) {
      const existingExample = await exampleRepository.findByEmailWithException(data.email, id);
      if (existingExample) {
        throw new AppError('Email already exists', 409);
      }
    }

    return await exampleRepository.update(id, { $set: data });
  }

  async delete(id: string): Promise<IExample | null> {
    return await exampleRepository.delete(id);
  }

  async searchByName(searchTerm: string): Promise<IExample[]> {
    return await exampleRepository.searchByName(searchTerm);
  }

  async getActiveExamples(): Promise<IExample[]> {
    return await exampleRepository.findActiveExamples();
  }

  async toggleActive(id: string): Promise<IExample | null> {
    return await exampleRepository.toggleActive(id);
  }

  async getPaginated(page: number = 1, limit: number = 10) {
    return await exampleRepository.findWithPagination({}, page, limit);
  }
}

export const exampleService = new ExampleService();
