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

/**
 * Canonical representation of a SQL NULL dimension value across the UI and
 * every chart plugin. Keep in sync with `NULL_STRING` in `superset/constants.py`.
 */
export const NULL_STRING = '<NULL>';

/**
 * Whether a dimension value is a SQL NULL (or missing from the record).
 */
export function isNullValue(value: unknown): boolean {
  return value === null || value === undefined;
}

/**
 * Label for a dimension value: `NULL_STRING` for SQL NULLs, the string
 * representation of the value otherwise.
 */
export function formatNullValue(value: unknown): string {
  return isNullValue(value) ? NULL_STRING : String(value);
}
