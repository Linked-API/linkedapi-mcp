import { OPERATION_NAME, TRetrieveSavedPostsParams, TSavedPost } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';

import { OperationTool } from '../utils/linked-api-tool.js';

export class RetrieveSavedPostsTool extends OperationTool<
  TRetrieveSavedPostsParams,
  Array<TSavedPost>
> {
  public override readonly name = 'retrieve_saved_posts';
  public override readonly operationName = OPERATION_NAME.retrieveSavedPosts;
  protected override readonly schema = z.object({
    limit: z.number().int().min(1).max(100).optional(),
  });

  public override getTool(): Tool {
    return {
      name: this.name,
      description:
        "Retrieve posts from the account's saved list, newest saved first (st.retrieveSavedPosts). Returns url, time, activityUrn, author and text. time is the publication time, not the saved time. Author uses the standard person or company actor shape. Reaction, comment and repost counts, viewer reaction and media are not part of this saved-list result. An empty saved list returns an empty array.",
      inputSchema: {
        type: 'object',
        properties: {
          limit: {
            type: 'integer',
            minimum: 1,
            maximum: 100,
            description: 'Maximum number of posts to retrieve (default 20).',
          },
        },
      },
    };
  }
}
