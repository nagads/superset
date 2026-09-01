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
 * Canonical placeholder for a NULL dimension value. Keep in sync with
 * NULL_STRING in superset/constants.py.
 */
export const NULL_STRING = '<NULL>';

/** HTML entity form of NULL_STRING, safe to inject into sanitized markup. */
export const ESCAPED_NULL_STRING = '&lt;NULL&gt;';

/**
 * Render a dimension value as text, labelling NULL values with NULL_STRING so
 * they are distinguishable from an empty label.
 */
export function formatNullValue(value: unknown): string {
  return value === null || value === undefined ? NULL_STRING : String(value);
}

/**
 * Escape NULL_STRING occurrences in a markup string. NULL_STRING looks like an
 * HTML tag, so an HTML sanitizer that strips unknown tags would otherwise drop
 * it and the label would silently render empty.
 */
export function escapeNullString(htmlString: string): string {
  return htmlString.split(NULL_STRING).join(ESCAPED_NULL_STRING);
}
