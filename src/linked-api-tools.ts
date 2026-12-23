import LinkedApi, { HttpClient } from '@linkedapi/node';
import { Tool } from '@modelcontextprotocol/sdk/types.js';

import { AcceptInvitationTool } from './tools/accept-invitation.js';
import { AdminCancelConnectionSessionTool } from './tools/admin-cancel-connection-session.js';
import { AdminConnectAccountTool } from './tools/admin-connect-account.js';
import { AdminCreateReconnectionSessionTool } from './tools/admin-create-reconnection-session.js';
import { AdminDeleteLimitsTool } from './tools/admin-delete-limits.js';
import { AdminDisconnectAccountTool } from './tools/admin-disconnect-account.js';
import { AdminGetAccountsTool } from './tools/admin-get-accounts.js';
import { AdminGetConnectionSessionTool } from './tools/admin-get-connection-session.js';
import { AdminGetLimitsDefaultsTool } from './tools/admin-get-limits-defaults.js';
import { AdminGetLimitsUsageTool } from './tools/admin-get-limits-usage.js';
import { AdminGetLimitsTool } from './tools/admin-get-limits.js';
import { AdminGetSeatsTool } from './tools/admin-get-seats.js';
import { AdminGetSubscriptionStatusTool } from './tools/admin-get-subscription-status.js';
import { AdminRegenerateTokenTool } from './tools/admin-regenerate-token.js';
import { AdminReparseAccountInfoTool } from './tools/admin-reparse-account-info.js';
import { AdminResetLimitsTool } from './tools/admin-reset-limits.js';
import { AdminSetLimitsTool } from './tools/admin-set-limits.js';
import { AdminSetSeatsTool } from './tools/admin-set-seats.js';
import { ArchiveJobTool } from './tools/archive-job.js';
import { CheckConnectionStatusTool } from './tools/check-connection-status.js';
import { CommentOnPostTool } from './tools/comment-on-post.js';
import { CreatePostTool } from './tools/create-post.js';
import { CreateRepostTool } from './tools/create-repost.js';
import { CreateSignalTool } from './tools/create-signal.js';
import { DeleteSignalTool } from './tools/delete-signal.js';
import { DeleteTrackedJobTool } from './tools/delete-tracked-job.js';
import { EndorsePersonSkillTool } from './tools/endorse-person-skill.js';
import { EndorsePersonSkillsTool } from './tools/endorse-person-skills.js';
import { ExecuteCustomWorkflowTool } from './tools/execute-custom-workflow.js';
import { FetchCompanyTool } from './tools/fetch-company.js';
import { FetchJobTool } from './tools/fetch-job.js';
import { FetchPersonTool } from './tools/fetch-person.js';
import { FetchPostTool } from './tools/fetch-post.js';
import { FindPersonByEmailTool } from './tools/find-person-by-email.js';
import { FindPersonEmailTool } from './tools/find-person-email.js';
import { FollowCompanyTool } from './tools/follow-company.js';
import { FollowPersonTool } from './tools/follow-person.js';
import { GetApiUsageTool } from './tools/get-api-usage-stats.js';
import { GetChangelogTool } from './tools/get-changelog.js';
import { GetConversationTool } from './tools/get-conversation.js';
import { GetInboxTool } from './tools/get-inbox.js';
import { GetNetworkTool } from './tools/get-network.js';
import { GetSignalEventsTool } from './tools/get-signal-events.js';
import { GetSignalTool } from './tools/get-signal.js';
import { GetSignalsTool } from './tools/get-signals.js';
import { GetWorkflowResultTool } from './tools/get-workflow-result.js';
import { IgnoreInvitationTool } from './tools/ignore-invitation.js';
import { ManageConversationTool } from './tools/manage-conversation.js';
import { NvCreateListTool } from './tools/nv-create-list.js';
import { NvCreateSavedSearchTool } from './tools/nv-create-saved-search.js';
import { NvDeleteListTool } from './tools/nv-delete-list.js';
import { NvDeleteSavedSearchTool } from './tools/nv-delete-saved-search.js';
import { NvFetchCompanyTool } from './tools/nv-fetch-company.js';
import { NvFetchPersonTool } from './tools/nv-fetch-person.js';
import { NvGetConversationTool } from './tools/nv-get-conversation.js';
import { NvManageConversationTool } from './tools/nv-manage-conversation.js';
import { NvRemoveAccountFromListTool } from './tools/nv-remove-account-from-list.js';
import { NvRemoveLeadFromListTool } from './tools/nv-remove-lead-from-list.js';
import { NvRenameListTool } from './tools/nv-rename-list.js';
import { NvRetrieveAlertsTool } from './tools/nv-retrieve-alerts.js';
import { NvRetrieveListAccountsTool } from './tools/nv-retrieve-list-accounts.js';
import { NvRetrieveListLeadsTool } from './tools/nv-retrieve-list-leads.js';
import { NvRetrieveListsTool } from './tools/nv-retrieve-lists.js';
import { NvRetrieveSavedSearchesTool } from './tools/nv-retrieve-saved-searches.js';
import { NvRetrieveThreadsTool } from './tools/nv-retrieve-threads.js';
import { NvSaveAccountTool } from './tools/nv-save-account.js';
import { NvSaveLeadTool } from './tools/nv-save-lead.js';
import { NvSearchCompaniesTool } from './tools/nv-search-companies.js';
import { NvSearchPeopleTool } from './tools/nv-search-people.js';
import { NvSendMessageTool } from './tools/nv-send-message.js';
import { NvSyncConversationTool } from './tools/nv-sync-conversation.js';
import { NvSyncInboxTool } from './tools/nv-sync-inbox.js';
import { NvUnsaveAccountTool } from './tools/nv-unsave-account.js';
import { NvUnsaveLeadTool } from './tools/nv-unsave-lead.js';
import { PauseSignalTool } from './tools/pause-signal.js';
import { RcArchiveProjectTool } from './tools/rc-archive-project.js';
import { RcCreateProjectTool } from './tools/rc-create-project.js';
import { RcFetchPersonTool } from './tools/rc-fetch-person.js';
import { RcRenameProjectTool } from './tools/rc-rename-project.js';
import { RcRetrieveProjectCandidatesTool } from './tools/rc-retrieve-project-candidates.js';
import { RcRetrieveProjectsTool } from './tools/rc-retrieve-projects.js';
import { RcSaveToProjectTool } from './tools/rc-save-to-project.js';
import { RcSearchPeopleTool } from './tools/rc-search-people.js';
import { RcSendMessageTool } from './tools/rc-send-message.js';
import { RcSyncInboxTool } from './tools/rc-sync-inbox.js';
import { ReactToCommentTool } from './tools/react-to-comment.js';
import { ReactToPostTool } from './tools/react-to-post.js';
import { RemoveConnectionTool } from './tools/remove-connection.js';
import { ReplyToCommentTool } from './tools/reply-to-comment.js';
import { ResumeSignalTool } from './tools/resume-signal.js';
import { RetrieveConnectionsTool } from './tools/retrieve-connections.js';
import { RetrieveFeedTool } from './tools/retrieve-feed.js';
import { RetrieveInvitationsTool } from './tools/retrieve-invitations.js';
import { RetrievePendingRequestsTool } from './tools/retrieve-pending-requests.js';
import { RetrievePerformanceTool } from './tools/retrieve-performance.js';
import { RetrieveProfileViewersTool } from './tools/retrieve-profile-viewers.js';
import { RetrieveSavedPostsTool } from './tools/retrieve-saved-posts.js';
import { RetrieveSSITool } from './tools/retrieve-ssi.js';
import { RetrieveThreadsTool } from './tools/retrieve-threads.js';
import { RetrieveTrackedJobsTool } from './tools/retrieve-tracked-jobs.js';
import { SaveJobTool } from './tools/save-job.js';
import { SavePostTool } from './tools/save-post.js';
import { SearchCompaniesTool } from './tools/search-companies.js';
import { SearchJobsTool } from './tools/search-jobs.js';
import { SearchPeopleTool } from './tools/search-people.js';
import { SearchPostsTool } from './tools/search-posts.js';
import { SendConnectionRequestTool } from './tools/send-connection-request.js';
import { SendFeedbackTool } from './tools/send-feedback.js';
import { SendMessageTool } from './tools/send-message.js';
import { SetJobStageTool } from './tools/set-job-stage.js';
import { SyncConversationTool } from './tools/sync-conversation.js';
import { SyncInboxTool } from './tools/sync-inbox.js';
import { SyncNetworkTool } from './tools/sync-network.js';
import { UnarchiveJobTool } from './tools/unarchive-job.js';
import { UnfollowCompanyTool } from './tools/unfollow-company.js';
import { UnfollowPersonTool } from './tools/unfollow-person.js';
import { UnsaveJobTool } from './tools/unsave-job.js';
import { UnsavePostTool } from './tools/unsave-post.js';
import { UpdateProfileAboutTool } from './tools/update-profile-about.js';
import { UpdateProfileIntroTool } from './tools/update-profile-intro.js';
import { WithdrawConnectionRequestTool } from './tools/withdraw-connection-request.js';
import { WithdrawConnectionRequestsTool } from './tools/withdraw-connection-requests.js';
import type { TLinkedApiToolResult } from './types/linked-api-tool-result.type.js';
import { AdminTool } from './utils/admin-tool.js';
import { PublicTool } from './utils/public-tool.js';

interface TRegisteredLinkedApiTool {
  readonly name: string;
  getTool(): Tool;
  validate(args: unknown): unknown;
  execute(options: {
    linkedapi: LinkedApi;
    args: never;
    mcpClient: string;
    httpClient: HttpClient;
  }): Promise<TLinkedApiToolResult<unknown>>;
}

export class LinkedApiTools {
  public readonly tools: ReadonlyArray<TRegisteredLinkedApiTool>;
  public readonly adminTools: ReadonlyArray<AdminTool<unknown, unknown>>;
  public readonly publicTools: ReadonlyArray<PublicTool<unknown, unknown>>;

  constructor() {
    this.tools = [
      // Standard tools
      new SendMessageTool(),
      new SyncInboxTool(),
      new GetInboxTool(),
      new SyncConversationTool(),
      new GetConversationTool(),
      new SyncNetworkTool(),
      new GetNetworkTool(),
      new ManageConversationTool(),
      new RetrieveThreadsTool(),
      new CheckConnectionStatusTool(),
      new RetrieveConnectionsTool(),
      new SendConnectionRequestTool(),
      new WithdrawConnectionRequestTool(),
      new WithdrawConnectionRequestsTool(),
      new RetrievePendingRequestsTool(),
      new RetrieveInvitationsTool(),
      new AcceptInvitationTool(),
      new IgnoreInvitationTool(),
      new RemoveConnectionTool(),
      new SearchCompaniesTool(),
      new SearchPeopleTool(),
      new SearchJobsTool(),
      new SearchPostsTool(),
      new FetchCompanyTool(),
      new FetchPersonTool(),
      new FindPersonEmailTool(),
      new FindPersonByEmailTool(),
      new EndorsePersonSkillTool(),
      new EndorsePersonSkillsTool(),
      new FollowPersonTool(),
      new UnfollowPersonTool(),
      new FollowCompanyTool(),
      new UnfollowCompanyTool(),
      new FetchPostTool(),
      new FetchJobTool(),
      new RetrieveTrackedJobsTool(),
      new SaveJobTool(),
      new UnsaveJobTool(),
      new SetJobStageTool(),
      new ArchiveJobTool(),
      new UnarchiveJobTool(),
      new DeleteTrackedJobTool(),
      new ReactToPostTool(),
      new CommentOnPostTool(),
      new ReactToCommentTool(),
      new ReplyToCommentTool(),
      new CreatePostTool(),
      new CreateRepostTool(),
      new RetrieveFeedTool(),
      new RetrieveSavedPostsTool(),
      new SavePostTool(),
      new UnsavePostTool(),
      new RetrieveProfileViewersTool(),
      new RetrieveSSITool(),
      new RetrievePerformanceTool(),
      new UpdateProfileIntroTool(),
      new UpdateProfileAboutTool(),
      // Sales Navigator tools
      new NvSendMessageTool(),
      new NvSyncInboxTool(),
      new NvSyncConversationTool(),
      new NvGetConversationTool(),
      new NvManageConversationTool(),
      new NvRetrieveThreadsTool(),
      new NvRetrieveAlertsTool(),
      new NvRetrieveListsTool(),
      new NvDeleteListTool(),
      new NvCreateListTool(),
      new NvDeleteSavedSearchTool(),
      new NvCreateSavedSearchTool(),
      new NvRetrieveSavedSearchesTool(),
      new NvRenameListTool(),
      new NvRemoveAccountFromListTool(),
      new NvRemoveLeadFromListTool(),
      new NvRetrieveListAccountsTool(),
      new NvRetrieveListLeadsTool(),
      new NvUnsaveAccountTool(),
      new NvSaveAccountTool(),
      new NvUnsaveLeadTool(),
      new NvSaveLeadTool(),
      new NvSearchCompaniesTool(),
      new NvSearchPeopleTool(),
      new NvFetchCompanyTool(),
      new NvFetchPersonTool(),
      new RcSearchPeopleTool(),
      new RcFetchPersonTool(),
      new RcRetrieveProjectsTool(),
      new RcRetrieveProjectCandidatesTool(),
      new RcSaveToProjectTool(),
      new RcCreateProjectTool(),
      new RcRenameProjectTool(),
      new RcArchiveProjectTool(),
      new RcSendMessageTool(),
      new RcSyncInboxTool(),
      // Signal tools
      new CreateSignalTool(),
      new GetSignalsTool(),
      new GetSignalTool(),
      new PauseSignalTool(),
      new ResumeSignalTool(),
      new DeleteSignalTool(),
      new GetSignalEventsTool(),
      // Other tools
      new ExecuteCustomWorkflowTool(),
      new GetWorkflowResultTool(),
      new GetApiUsageTool(),
      new SendFeedbackTool(),
    ];

    this.adminTools = [
      new AdminGetSubscriptionStatusTool(),
      new AdminGetSeatsTool(),
      new AdminSetSeatsTool(),
      new AdminGetAccountsTool(),
      new AdminReparseAccountInfoTool(),
      new AdminCreateReconnectionSessionTool(),
      new AdminConnectAccountTool(),
      new AdminGetConnectionSessionTool(),
      new AdminCancelConnectionSessionTool(),
      new AdminDisconnectAccountTool(),
      new AdminRegenerateTokenTool(),
      new AdminGetLimitsDefaultsTool(),
      new AdminGetLimitsTool(),
      new AdminGetLimitsUsageTool(),
      new AdminSetLimitsTool(),
      new AdminDeleteLimitsTool(),
      new AdminResetLimitsTool(),
    ];

    this.publicTools = [new GetChangelogTool()];
  }

  public toolByName(name: string): TRegisteredLinkedApiTool | undefined {
    return this.tools.find((tool) => tool.name === name);
  }

  public adminToolByName(name: string): AdminTool<unknown, unknown> | undefined {
    return this.adminTools.find((tool) => tool.name === name);
  }

  public publicToolByName(name: string): PublicTool<unknown, unknown> | undefined {
    return this.publicTools.find((tool) => tool.name === name);
  }
}
