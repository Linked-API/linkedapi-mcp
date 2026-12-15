import { OPERATION_NAME, TWithdrawConnectionRequestsParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class WithdrawConnectionRequestsTool extends OperationTool<
  TWithdrawConnectionRequestsParams,
  void
> {
  public override readonly name = 'withdraw_connection_requests';
  public override readonly operationName = OPERATION_NAME.withdrawConnectionRequests;
  protected override readonly schema = z.object({
    olderThan: z.string().optional(),
    limit: z.number().int().min(1).max(50).optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        'Withdraw outgoing connection requests, oldest matching first (st.withdrawConnectionRequests). Returns no data. No matching requests is a successful outcome. Use retrieve_pending_requests to check the state afterwards. Withdrawals cannot be restored; LinkedIn blocks re-inviting the same person for up to three weeks. Do not retry while this workflow is running: another call can withdraw more requests.',
      inputSchema: {
        type: 'object',
        properties: {
          olderThan: {
            type: 'string',
            description:
              'Optional minimum age: positive integer with h, d, w or mo, e.g. 12h, 5d, 2w, 3mo. Durations above three weeks must be in months; other values are rejected. Omit for no age filter.',
          },
          limit: {
            type: 'integer',
            minimum: 1,
            maximum: 50,
            description: 'Maximum requests to withdraw (default 20).',
          },
        },
      },
    };
  }
}
