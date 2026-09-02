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
import { NULL_STRING, formatNullableValue } from '@superset-ui/core';

test('formatNullableValue returns NULL_STRING for null and undefined', () => {
  expect(formatNullableValue(null)).toBe(NULL_STRING);
  expect(formatNullableValue(undefined)).toBe(NULL_STRING);
});

test('formatNullableValue stringifies other values, including falsy ones', () => {
  expect(formatNullableValue('a')).toBe('a');
  expect(formatNullableValue(0)).toBe('0');
  expect(formatNullableValue(false)).toBe('false');
  expect(formatNullableValue('')).toBe('');
});
