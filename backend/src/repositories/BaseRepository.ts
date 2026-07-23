import type { Model, UpdateQuery } from 'mongoose';
import { buildPaginatedResult, normalizePagination, type PaginationQuery } from '../utils/pagination';

type Filter = Record<string, unknown>;

export class BaseRepository<T> {
  constructor(protected readonly model: Model<T>) {}

  create(data: Partial<T>) {
    return this.model.create(data);
  }

  findById(id: string) {
    return this.model.findById(id);
  }

  findOne(filter: Filter) {
    return this.model.findOne(filter as never);
  }

  find(filter: Filter = {}, options: PaginationQuery = {}) {
    const { page, limit, sort, order, skip } = normalizePagination(options);
    const query = this.model
      .find(filter as never)
      .sort({ [sort]: order } as Record<string, 1 | -1>)
      .skip(skip)
      .limit(limit);

    return Promise.all([query.exec(), this.model.countDocuments(filter as never)]).then(
      ([items, total]) => buildPaginatedResult(items, total, page, limit),
    );
  }

  findAll(filter: Filter = {}, sort: Record<string, 1 | -1> = { order: 1 }) {
    return this.model.find(filter as never).sort(sort).exec();
  }

  updateById(id: string, data: UpdateQuery<T>) {
    return this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  deleteById(id: string) {
    return this.model.findByIdAndDelete(id);
  }

  count(filter: Filter = {}) {
    return this.model.countDocuments(filter as never);
  }
}
