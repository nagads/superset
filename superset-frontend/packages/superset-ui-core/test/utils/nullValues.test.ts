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
  escapeNullString,
  formatNullValue,
  NULL_STRING,
  NULL_STRING_HTML,
  sanitizeHtml,
} from '@superset-ui/core';

test('formatNullValue replaces null and undefined with NULL_STRING', () => {
  expect(formatNullValue(null)).toBe(NULL_STRING);
  expect(formatNullValue(undefined)).toBe(NULL_STRING);
});

test('formatNullValue passes other values through untouched', () => {
  expect(formatNullValue('alpha')).toBe('alpha');
  expect(formatNullValue(0)).toBe(0);
  expect(formatNullValue(false)).toBe(false);
  expect(formatNullValue('')).toBe('');
});

test('escapeNullString survives HTML sanitization', () => {
  expect(escapeNullString(`a ${NULL_STRING} b`)).toBe(
    `a ${NULL_STRING_HTML} b`,
  );
  expect(sanitizeHtml(escapeNullString(NULL_STRING))).toContain(
    NULL_STRING_HTML,
  );
  // without escaping, the sanitizer strips <NULL> as an unknown tag
  expect(sanitizeHtml(NULL_STRING)).not.toContain('NULL');
});
