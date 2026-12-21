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

import { ApiProperty } from "@nestjs/swagger";

// dto/create-account.dto.ts
export class RevokeDidDto {
    @ApiProperty({
        description: 'File ID of the DID document to revoke',
        example: '0.0.12345678',
        required: true,
        type: String
    })
    fileId: string; // unique user/company identifier
    @ApiProperty({
        description: 'Reason for revocation',
        example: 'User requested revocation',
        required: true,
        type: String
    })
    revocationReason: string; // reason for revocation
}