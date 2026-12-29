import {GeneralUtils} from './general.util';

describe('GeneralUtils', () => {
  const generateUtils = GeneralUtils;

  describe('getTraceId', () => {
    it('should return an empty string', () => {
      const result = generateUtils.getTraceId;
      expect(result).toEqual('');
    });
  });
});
