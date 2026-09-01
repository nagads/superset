/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import {
  ESCAPED_NULL_STRING,
  NULL_STRING,
  escapeNullString,
  formatNullValue,
} from './nullValue';

test('formatNullValue labels null and undefined with NULL_STRING', () => {
  expect(formatNullValue(null)).toBe(NULL_STRING);
  expect(formatNullValue(undefined)).toBe(NULL_STRING);
});

test('formatNullValue stringifies other values, including falsy ones', () => {
  expect(formatNullValue('alpha')).toBe('alpha');
  expect(formatNullValue('')).toBe('');
  expect(formatNullValue(0)).toBe('0');
  expect(formatNullValue(false)).toBe('false');
});

test('escapeNullString escapes every NULL_STRING occurrence', () => {
  expect(escapeNullString(`<b>${NULL_STRING}</b> and ${NULL_STRING}`)).toBe(
    `<b>${ESCAPED_NULL_STRING}</b> and ${ESCAPED_NULL_STRING}`,
  );
  expect(escapeNullString('<b>alpha</b>')).toBe('<b>alpha</b>');
});
