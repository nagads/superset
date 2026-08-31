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
 * Canonical representation of a NULL dimension value across all plugins.
 * Keep in sync with `NULL_STRING` in superset/constants.py.
 */
export const NULL_STRING = '<NULL>';

/**
 * HTML entity encoded form of NULL_STRING, safe to embed in markup that goes
 * through an HTML sanitizer.
 */
export const NULL_STRING_HTML = '&lt;NULL&gt;';

/**
 * Replaces a null or undefined dimension value with NULL_STRING, passing any
 * other value through untouched so numeric and temporal values keep their type.
 */
export function formatNullValue<T>(value: T): NonNullable<T> | string {
  return value === null || value === undefined
    ? NULL_STRING
    : (value as NonNullable<T>);
}

/**
 * Encodes NULL_STRING as HTML entities. HTML sanitizers strip `<NULL>` as an
 * unknown tag, which silently hides NULL dimensions from labels and tooltips.
 */
export function escapeNullString(text: string): string {
  return String(text).split(NULL_STRING).join(NULL_STRING_HTML);
}
