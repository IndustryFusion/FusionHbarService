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

class VcTwinEntry {
    @ApiProperty({ example: 'urn:twin:laser-001' })
    twinUrn: string;

    @ApiProperty({ example: 'active', required: false })
    status?: string;
}

export class IssueVcBatchDto {
    @ApiProperty({ example: 'did:hedera:0.0.12345' })
    holderDid: string;

    @ApiProperty({ example: '0.0.45678' })
    subAccountId: string;

    @ApiProperty({ example: '302e020100300506032b657004220420...', description: 'Private key in hex or PEM format' })
    privateKey: string;

    @ApiPropertyOptional({ description: 'Location of the twin', example: 'Germany' })
    location?: string;

    @ApiProperty({
        type: [VcTwinEntry],
        description: 'List of twins with their statuses',
    })
    twins: VcTwinEntry[];
}