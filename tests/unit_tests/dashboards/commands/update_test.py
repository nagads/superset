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


def test_process_tab_diff_ignores_stored_layout_without_position_json() -> None:
    """An update that carries no ``position_json`` must not read the tab tree.

    Reading it makes every write to a dashboard depend on the stored layout
    being resolvable, so a payload unrelated to the layout would fail.
    """
    command = UpdateDashboardCommand(1, {"published": True})
    model = MagicMock()
    type(model).tabs = PropertyMock(side_effect=AssertionError("tabs was read"))
    command._model = model  # noqa: SLF001

    command.process_tab_diff()
