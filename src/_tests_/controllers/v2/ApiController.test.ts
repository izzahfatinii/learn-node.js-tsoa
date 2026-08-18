import { ApiControllerV2 } from '../../../controllers/v2/ApiController';

describe('ApiController V2', () => {
  let controller: ApiControllerV2;

  beforeEach(() => {
    controller = new ApiControllerV2();
  });

  test('welcome should return a welcome message with version', () => {
    const result = controller.welcome();
    expect(result).toEqual({
      message: 'Welcome to the V2 API!',
      version: 'v2',
    });
  });
});
