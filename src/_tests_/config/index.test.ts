describe('Config', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  test('should use default values when environment variables are not set', () => {
    delete process.env.PORT;
    delete process.env.NODE_ENV;

    const { config } = require('../../config');

    expect(config.port).toBe(3000);
    expect(config.nodeEnv).toBe('local');
  });

  test('should use environment variables when set', () => {
    process.env.PORT = '4000';
    process.env.NODE_ENV = 'production';

    const { config } = require('../../config');

    expect(config.port).toBe(4000);
    expect(config.nodeEnv).toBe('production');
  });
});
