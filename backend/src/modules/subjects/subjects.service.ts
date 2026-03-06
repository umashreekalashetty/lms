import { SubjectsRepository } from './subjects.repository';
import { NotFoundError } from '../../middleware/error.middleware';

export class SubjectsService {
  private subjectsRepository: SubjectsRepository;

  constructor() {
    this.subjectsRepository = new SubjectsRepository();
  }

  async getAllPublished() {
    return await this.subjectsRepository.getAllPublished();
  }

  async getById(id: number) {
    const subject = await this.subjectsRepository.getById(id);
    if (!subject) {
      throw new NotFoundError('Subject');
    }
    return subject;
  }

  async getSubjectTree(subjectId: number, userId?: number) {
    const result = await this.subjectsRepository.getSubjectTree(subjectId, userId);
    if (!result) {
      throw new NotFoundError('Subject');
    }
    return result;
  }
}
