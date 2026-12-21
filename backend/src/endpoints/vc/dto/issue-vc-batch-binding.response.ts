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

class IssueVcBindingBatchResultDto {
  @ApiProperty({ example: 'success', enum: ['success', 'error'] })
  status: string;

  @ApiPropertyOptional({ example: 'urn:vc:twin:laser-001', description: 'Verifiable Credential ID (if success)' })
  vcId?: string;

  @ApiPropertyOptional({ example: 'urn:ifric:laser-001', description: 'URN of the binding (if success)' })
  bindingUrn?: string;

  @ApiPropertyOptional({ example: '0.0.45678', description: 'HCS binding topic ID (if success)' })
  bindingTopicId?: string;

  @ApiPropertyOptional({ example: '42', description: 'HCS sequence number (if success)' })
  sequenceNumber?: string;

  @ApiPropertyOptional({ description: 'The signed VC payload (if success)' })
  vc?: object;

  @ApiPropertyOptional({ example: 'Failed to issue VC for urn:twin:laser-001: invalid key' })
  message?: string;
}



export class IssueVcBindingBatchResponseDto {
  @ApiProperty({
    type: [IssueVcBindingBatchResultDto],
    description: 'Results per twinUrn, indicating success or error',
  })
  results: IssueVcBindingBatchResultDto[];
}
