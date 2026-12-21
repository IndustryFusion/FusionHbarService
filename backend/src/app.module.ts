//
// Copyright (c) 2026 IndustryFusion Foundation
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//   http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DidService } from './endpoints/did/did.service';
import { DidController } from './endpoints/did/did.controller';
import { VcController } from './endpoints/vc/vc.controller';
import { AccountController } from './endpoints/account/account.controller';
import { VcService } from './endpoints/vc/vc.service';
import { AccountService } from './endpoints/account/account.service';
import { HederaClientProvider } from './hashgraph.provider';
import { MirrorNodeService } from './endpoints/vc/mirror-node.service';

@Module({
  imports: [],
  controllers: [AppController, DidController, VcController, AccountController],
  providers: [AppService, DidService, VcService, AccountService, HederaClientProvider, MirrorNodeService],
  exports: [HederaClientProvider]
})
export class AppModule {}
