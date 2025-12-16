import { createSlice } from './create-slice';

describe('test createSlice', () => {
  const testSlice = createSlice({
    name: 'test',
    reducers: {
      add: function () {},
      remove: null,
    },
  });

  const secondSlice = createSlice({
    name: 'second',
    reducers: {
      test: function () {},
    },
  });

  test('given name', () => {
    expect(testSlice.name).toBe('test');
    expect(secondSlice.name).toBe('second');
  });

  test('list of actions', () => {
    expect(testSlice.actions).toHaveProperty('add');
    expect(testSlice.actions).toHaveProperty('remove');

    expect(secondSlice.actions).toHaveProperty('test');
  });

  test('call actions', () => {
    expect(testSlice.actions.add(1)).toEqual({
      action: 'test/add',
      payload: 1,
    });

    expect(testSlice.actions.remove(2)).toEqual({
      action: 'test/remove',
      payload: 2,
    });

    expect(secondSlice.actions.test(3)).toEqual({
      action: 'second/test',
      payload: 3,
    });
  });
});
