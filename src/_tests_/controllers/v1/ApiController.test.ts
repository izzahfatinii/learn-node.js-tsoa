import { ApiController } from '../../../controllers/v1/HealthController';

describe('ApiController V1', () => {
  let controller: ApiController;

  beforeEach(() => {
    controller = new ApiController();
  });

  test('welcome should return a welcome message', () => {
    const result = controller.welcome();
    expect(result).toEqual({
      message: 'Welcome to the Test API!'
    });
  });

  test('health should return a health status', () => {
    const result = controller.health();
    expect(result).toEqual({
      status: 'OK',
      message: 'Test service is healthy'
    });
  });
});
