import { BaseRepository } from './base.repository';
import { Example, IExample } from '../models/example.model';

export class ExampleRepository extends BaseRepository<IExample> {
  constructor() {
    super(Example);
  }

  async findByEmail(email: string): Promise<IExample | null> {
    return await this.model.findOne({ email }).exec();
  }

  async findActiveExamples(): Promise<IExample[]> {
    return await this.model.find({ isActive: true }).sort({ createdAt: -1 }).exec();
  }

  async findByEmailWithException(email: string, excludeId?: string): Promise<IExample | null> {
    const filter: any = { email };
    if (excludeId) {
      filter._id = { $ne: excludeId };
    }
    return await this.model.findOne(filter).exec();
  }

  async toggleActive(id: string): Promise<IExample | null> {
    const example = await this.findById(id);
    if (!example) return null;

    example.isActive = !example.isActive;
    return await example.save();
  }

  async searchByName(searchTerm: string): Promise<IExample[]> {
    return await this.model
      .find({
        name: { $regex: searchTerm, $options: 'i' },
      })
      .sort({ createdAt: -1 })
      .exec();
  }
}

export const exampleRepository = new ExampleRepository();
