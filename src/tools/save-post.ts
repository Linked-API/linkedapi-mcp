import { OPERATION_NAME, TSavePostParams } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class SavePostTool extends OperationTool<TSavePostParams, void> {
  public override readonly name = 'save_post' as const;
  public override readonly operationName = OPERATION_NAME.savePost;
  protected override readonly schema = z
    .object({
      postUrl: z.string().min(1).optional(),
      postUrn: z.string().min(1).optional(),
    })
    .refine(({ postUrl, postUrn }) => postUrl !== undefined || postUrn !== undefined, {
      message: 'A post URL or URN is required.',
    });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Save a post to the account's saved list (st.savePost). A post that is already saved succeeds without changes. Fails with postNotFound or saveControlNotOffered. Returns a workflow acknowledgement; use get_workflow_result with operationName savePost. Success has no result data.",
      inputSchema: {
        type: 'object',
        properties: {
          postUrl: {
            type: 'string',
            minLength: 1,
            description:
              'Post URL. Provide this or postUrn; when both are given, they must refer to the same post.',
          },
          postUrn: {
            type: 'string',
            minLength: 1,
            description: 'Post URN, as an alternative to postUrl.',
          },
        },
        anyOf: [{ required: ['postUrl'] }, { required: ['postUrn'] }],
      },
    };
  }
}
