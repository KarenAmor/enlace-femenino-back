import {Environment} from '../../../model/enum/environment.enum';
import {typeOrmConfig} from './typeorm.config';
describe('typeOrmConfig', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const setDBEnvironmentVariables = () => {
    process.env.DB_HOST = 'test';
    process.env.DB_NAME = 'test';
    process.env.DB_USERNAME = 'test';
    process.env.DB_PASSWORD = 'test';
  };

  it('should return typeOrmConfig when is local', () => {
    process.env.APP_ENV = Environment.LOCAL;
    setDBEnvironmentVariables();

    const expected = {
      type: 'postgres',
      host: expect.stringContaining('test') as string,
      port: expect.any(Number) as number,
      username: expect.any(String) as string,
      password: expect.any(String) as string,
      ssl: undefined,
      database: expect.any(String) as string,
      synchronize: false,
      logging: false,
      poolSize: 10,
      connectTimeoutMS: 5000,
      extra: expect.any(Object) as object,
    };

    const result = typeOrmConfig();

    expect(result).toMatchObject(expected);
  });

  it('should return typeOrmConfig when is production', () => {
    process.env.APP_ENV = Environment.PRODUCTION;
    process.env.DB_POOL_SIZE = '10';
    process.env.DB_CONNECTION_TIMEOUT_IN_MS = 'test';
    setDBEnvironmentVariables();

    const expected = {
      type: 'postgres',
      host: expect.any(String) as string,
      port: expect.any(Number) as number,
      username: expect.any(String) as string,
      password: expect.any(String) as string,
      ssl: {rejectUnauthorized: false},
      database: expect.any(String) as string,
      synchronize: false,
      logging: false,
      poolSize: 10,
      connectTimeoutMS: 5000,
      extra: expect.any(Object) as object,
    };

    const result = typeOrmConfig();

    expect(result).toMatchObject(expected);
  });
});
