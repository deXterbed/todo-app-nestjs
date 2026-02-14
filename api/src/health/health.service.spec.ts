import { Test, TestingModule } from '@nestjs/testing';
import { HealthService } from './health.service';

describe('HealthService', () => {
  let service: HealthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HealthService],
    }).compile();

    service = module.get<HealthService>(HealthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return healthy status', () => {
    const status = service.getStatus();
    expect(status).toEqual({
      status: 'healthy',
      timestamp: expect.any(String),
    });
    expect(typeof status.timestamp).toBe('string');
  });
});
