import { OPERATION_NAME, TUnfollowCompanyParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class UnfollowCompanyTool extends OperationTool<TUnfollowCompanyParams, void> {
  public override readonly name = 'unfollow_company';
  public override readonly operationName = OPERATION_NAME.unfollowCompany;
  protected override readonly schema = z.object({
    companyUrl: z.string(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        'Allows you to unfollow a company page (st.unfollowCompany action). Unfollowing a company you do not follow succeeds without changing anything. Every success counts toward the stCompanyPageViews limit. If this workflow is still running, do not retry this tool; retrying counts toward the stCompanyPageViews limit again.',
      inputSchema: {
        type: 'object',
        properties: {
          companyUrl: {
            type: 'string',
            description:
              "Public or hashed LinkedIn URL of the company you want to unfollow. (e.g., 'https://www.linkedin.com/company/microsoft')",
          },
        },
        required: ['companyUrl'],
      },
    };
  }
}
