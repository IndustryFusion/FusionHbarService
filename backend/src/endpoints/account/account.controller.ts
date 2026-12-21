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

import { Body, Controller, HttpException, HttpStatus, Post } from '@nestjs/common';
import { CreateAccountDto } from './dto/create-account.dto';
import { AccountService } from './account.service';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateAccountResponse } from './dto/create-account.response';

@Controller('account')
export class AccountController {
    constructor(private readonly accountService: AccountService) { }

    @Post('create-subaccount')
    @ApiOperation({ summary: 'Create a Hedera subaccount and DID for a company or user' })
    @ApiBody({ type: CreateAccountDto })
    @ApiResponse({
        status: 201,
        description: 'Returns the new Hedera account ID, DID, fileId, and keyPair',
        type: CreateAccountResponse,
    })
    @ApiResponse({
        status: 500,
        description: 'Internal server error during subaccount creation',
    })

    @Post('create-subaccount')
    async createSubAccount(@Body() dto: CreateAccountDto): Promise<CreateAccountResponse> {
        try {
            return await this.accountService.createSubAccount(dto.companyUrn);
        } catch (error) {
            console.error('Account creation failed:', error);
            throw new HttpException(
                'Failed to create Hedera subaccount and DID',
                HttpStatus.INTERNAL_SERVER_ERROR,
            );
        }
    }
}
