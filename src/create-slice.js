/**
 * Написать функцию (createSlice), которая возвращает объект. Аргумент функции (param), это объект состоящий из ключей:
 *  - {string} name - переданное имя
 *  - {Object<string, any>} reducers - набор редюсеров, может быть любой набор ключей
 *
 * Результатом функции должен быть объект состоящий из ключей:
 *  - {string} name - переданное имя (name) в аргументе
 *  - {Object<string, function(payload: T): {action: string, payload: T}>} actions - объект, где ключи из reducers. А значение ключей, это фукнция,
 *       корторая возвращает объект { action: {name}/+{имя редюсера}, payload: <значение полученное в функции> }
 *
 * Работа функции покрыта тестом, там есть можно найти пример вызова и что должен содержать результат
 * Файл с тестом createSlice.test.js
 */

export function createSlice(param) {
  const { name, reducers = {} } = param;

  // code here
}
