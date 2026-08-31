# Licensed to the Apache Software Foundation (ASF) under one
# or more contributor license agreements.  See the NOTICE file
# distributed with this work for additional information
# regarding copyright ownership.  The ASF licenses this file
# to you under the Apache License, Version 2.0 (the
# "License"); you may not use this file except in compliance
# with the License.  You may obtain a copy of the License at
#
#   http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing,
# software distributed under the License is distributed on an
# "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
# KIND, either express or implied.  See the License for the
# specific language governing permissions and limitations
# under the License.

from unittest.mock import MagicMock, PropertyMock

from superset.commands.dashboard.update import UpdateDashboardCommand


def test_process_tab_diff_ignores_stored_tabs_without_position_json() -> None:
    """The stored layout is only resolved when the payload replaces it.

    Reading it unconditionally makes an update that carries no
    ``position_json`` -- toggling ``published``, say -- fail on a stored
    layout that cannot be resolved.
    """
    command = UpdateDashboardCommand(1, {"published": True})
    model = MagicMock()
    type(model).tabs = PropertyMock(side_effect=AssertionError("tabs was read"))
    command._model = model

    command.process_tab_diff()
