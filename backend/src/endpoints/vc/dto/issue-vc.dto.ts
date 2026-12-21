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

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class IssueVcDto {
  @ApiProperty({ description: 'DID of the VC holder', example: 'did:hedera:0.0.12345' })
  holderDid: string;

  @ApiProperty({ description: 'URN of the digital twin', example: 'urn:twin:laser-001' })
  twinUrn: string;

  @ApiProperty({ description: 'Location of the twin', example: 'Germany' })
  location: string;

  @ApiProperty({ description: 'Status of the twin', example: 'active' })
  status: string;

  @ApiProperty({ description: 'Private key of the owner in PEM or hex format', example: '302e020100300506032b657004220420...' })
  privateKey: string;

  @ApiProperty({ description: 'Sub-account ID of the digital twin owner', example: '0.0.98765' })
  subAccountId: string;
}