import type * as types from './types';
import type { ConfigOptions, FetchResponse } from 'api/dist/core'
import Oas from 'oas';
import APICore from 'api/dist/core';
import definition from './openapi.json';

class SDK {
  spec: Oas;
  core: APICore;

  constructor() {
    this.spec = Oas.init(definition);
    this.core = new APICore(this.spec, 'esputnik-com/1.0 (api/6.1.3)');
  }

  /**
   * Optionally configure various options that the SDK allows.
   *
   * @param config Object of supported SDK options and toggles.
   * @param config.timeout Override the default `fetch` request timeout of 30 seconds. This number
   * should be represented in milliseconds.
   */
  config(config: ConfigOptions) {
    this.core.setConfig(config);
  }

  /**
   * If the API you're using requires authentication you can supply the required credentials
   * through this method and the library will magically determine how they should be used
   * within your API request.
   *
   * With the exception of OpenID and MutualTLS, it supports all forms of authentication
   * supported by the OpenAPI specification.
   *
   * @example <caption>HTTP Basic auth</caption>
   * sdk.auth('username', 'password');
   *
   * @example <caption>Bearer tokens (HTTP or OAuth 2)</caption>
   * sdk.auth('myBearerToken');
   *
   * @example <caption>API Keys</caption>
   * sdk.auth('myApiKey');
   *
   * @see {@link https://spec.openapis.org/oas/v3.0.3#fixed-fields-22}
   * @see {@link https://spec.openapis.org/oas/v3.1.0#fixed-fields-22}
   * @param values Your auth credentials for the API; can specify up to two strings or numbers.
   */
  auth(...values: string[] | number[]) {
    this.core.setAuth(...values);
    return this;
  }

  /**
   * If the API you're using offers alternate server URLs, and server variables, you can tell
   * the SDK which one to use with this method. To use it you can supply either one of the
   * server URLs that are contained within the OpenAPI definition (along with any server
   * variables), or you can pass it a fully qualified URL to use (that may or may not exist
   * within the OpenAPI definition).
   *
   * @example <caption>Server URL with server variables</caption>
   * sdk.server('https://{region}.api.example.com/{basePath}', {
   *   name: 'eu',
   *   basePath: 'v14',
   * });
   *
   * @example <caption>Fully qualified server URL</caption>
   * sdk.server('https://eu.api.example.com/v14');
   *
   * @param url Server URL
   * @param variables An object of variables to replace into the server URL.
   */
  server(url: string, variables = {}) {
    this.core.setServer(url, variables);
  }

  /**
   * Creates or updates contacts in real-time. <a
   * href="https://docs.esputnik.com/docs/adding-new-users">Details ></a>.<br/>The guide on
   * bulk contact uploading and updating is available <a
   * href="https://docs.esputnik.com/docs/uploading-file-with-user-profile-data">at the
   * link</a>.<br/><a
   * href="https://docs.esputnik.com/reference/addupdate-a-contact-request-example">Request
   * example</a>.
   *
   * @summary Add/update a contact
   */
  addContact(body: types.AddContactBodyParam): Promise<FetchResponse<200, types.AddContactResponse200>> {
    return this.core.fetch('/api/v1/contact', 'post', body);
  }

  /**
   * The method is used for deleting a contact identified by externalCustomerId.
   *
   * @summary Delete contact by externalCustomerId
   */
  deleteContact(metadata?: types.DeleteContactMetadataParam): Promise<FetchResponse<number, types.DeleteContactResponseDefault>> {
    return this.core.fetch('/api/v1/contact', 'delete', metadata);
  }

  /**
   * The method is used for <a
   * href="https://docs.esputnik.com/reference/integrating-subscription-form-via-api">the
   * integration of subscription forms</a>.<br/>If a contact does not exist, it is created
   * with the non-confirmed email.<br/>If a contact exists, the contact fields are updated
   * (except existing media channels).<br/>New contacts are created with a <b>not
   * confirmed</b> status.<br/>
   *
   * @summary Subscribe a contact
   */
  subscribeContact(body: types.SubscribeContactBodyParam): Promise<FetchResponse<200, types.SubscribeContactResponse200>> {
    return this.core.fetch('/api/v1/contact/subscribe', 'post', body);
  }

  /**
   * <br>Search for contacts. The method returns max 500 results.<br> The total amount of
   * contacts is in the <b>TotalCount</b> header.
   *
   * @summary Search for contacts
   */
  searchContacts(metadata?: types.SearchContactsMetadataParam): Promise<FetchResponse<200, types.SearchContactsResponse200>> {
    return this.core.fetch('/api/v1/contacts', 'get', metadata);
  }

  /**
   * The method adds new contacts and updates existing contacts. Asynchronous processing is
   * used; requests may be handled in a different order or concurrently.
   *
   * @summary Add/update contacts
   */
  contactsBulkUpdate(body: types.ContactsBulkUpdateBodyParam): Promise<FetchResponse<200, types.ContactsBulkUpdateResponse200>> {
    return this.core.fetch('/api/v1/contacts', 'post', body);
  }

  /**
   * The method is used to import or update the contacts from an external file. The method
   * creates new contacts and updates existing ones.
   *
   * @summary Add/update contacts from external file
   */
  fileContactsBulkUpdate(body: types.FileContactsBulkUpdateBodyParam): Promise<FetchResponse<200, types.FileContactsBulkUpdateResponse200>> {
    return this.core.fetch('/api/v1/contacts/upload', 'post', body);
  }

  /**
   * The method is used for getting the status of the contact import session by the
   * asynchronous ID of the session.
   *
   * @summary Get contact import status
   */
  getImportSessionStatus(metadata: types.GetImportSessionStatusMetadataParam): Promise<FetchResponse<200, types.GetImportSessionStatusResponse200>> {
    return this.core.fetch('/api/v1/importstatus/{sessionId}', 'get', metadata);
  }

  /**
   * The method is used for getting the email addresses of contacts by their contactID.
   *
   * @summary Get email by contactID
   */
  getContactEmails(metadata: types.GetContactEmailsMetadataParam): Promise<FetchResponse<200, types.GetContactEmailsResponse200>> {
    return this.core.fetch('/api/v1/contacts/email', 'get', metadata);
  }

  /**
   * The method is used for adding email addresses to the list of unsubscribed contacts.
   *
   * @summary Add emails to unsubscribed list
   */
  addToUnsubscribed(body: types.AddToUnsubscribedBodyParam): Promise<FetchResponse<number, types.AddToUnsubscribedResponseDefault>> {
    return this.core.fetch('/api/v1/emails/unsubscribed/add', 'post', body);
  }

  /**
   * The method is used for removing email addresses from the list of unsubscribed contacts.
   *
   * @summary Remove emails from unsubscribed list
   */
  deleteFromUnsubscribed(body: types.DeleteFromUnsubscribedBodyParam): Promise<FetchResponse<number, types.DeleteFromUnsubscribedResponseDefault>> {
    return this.core.fetch('/api/v1/emails/unsubscribed/delete', 'post', body);
  }

  /**
   * The method is used to search for all contacts in a segment.
   *
   * @summary Get contacts from a segment
   */
  getGroupContacts(metadata: types.GetGroupContactsMetadataParam): Promise<FetchResponse<200, types.GetGroupContactsResponse200>> {
    return this.core.fetch('/api/v1/group/{id}/contacts', 'get', metadata);
  }

  /**
   * The method deletes contacts from a static segment by contact ids or external customer
   * ids. If don't specify any ids, all contacts will be deleted from the segment.
   *
   * @summary Delete from static segment
   */
  detachContactsFromGroup(body: types.DetachContactsFromGroupBodyParam, metadata: types.DetachContactsFromGroupMetadataParam): Promise<FetchResponse<200, types.DetachContactsFromGroupResponse200>>;
  detachContactsFromGroup(metadata: types.DetachContactsFromGroupMetadataParam): Promise<FetchResponse<200, types.DetachContactsFromGroupResponse200>>;
  detachContactsFromGroup(body?: types.DetachContactsFromGroupBodyParam | types.DetachContactsFromGroupMetadataParam, metadata?: types.DetachContactsFromGroupMetadataParam): Promise<FetchResponse<200, types.DetachContactsFromGroupResponse200>> {
    return this.core.fetch('/api/v1/group/{id}/contacts/detach', 'post', body, metadata);
  }

  /**
   * Attach contact to static segment by contact ids or external customer ids
   *
   * @summary Attach contact to static segment
   */
  attachContactsToGroup(body: types.AttachContactsToGroupBodyParam, metadata: types.AttachContactsToGroupMetadataParam): Promise<FetchResponse<200, types.AttachContactsToGroupResponse200>>;
  attachContactsToGroup(metadata: types.AttachContactsToGroupMetadataParam): Promise<FetchResponse<200, types.AttachContactsToGroupResponse200>>;
  attachContactsToGroup(body?: types.AttachContactsToGroupBodyParam | types.AttachContactsToGroupMetadataParam, metadata?: types.AttachContactsToGroupMetadataParam): Promise<FetchResponse<200, types.AttachContactsToGroupResponse200>> {
    return this.core.fetch('/api/v1/group/{id}/contacts/attach', 'post', body, metadata);
  }

  /**
   * The method searches for and returns the available segments.
   *
   * @summary Get segments
   */
  searchGroups(metadata?: types.SearchGroupsMetadataParam): Promise<FetchResponse<200, types.SearchGroupsResponse200>> {
    return this.core.fetch('/api/v1/groups', 'get', metadata);
  }

  /**
   * The method searches for and returns the available workflows.
   *
   * @summary Get workflows
   */
  searchWorkflows(metadata?: types.SearchWorkflowsMetadataParam): Promise<FetchResponse<200, types.SearchWorkflowsResponse200>> {
    return this.core.fetch('/api/v1/workflows', 'get', metadata);
  }

  /**
   * The method is used for getting the ID of a contact using the Mobile Push token ID.
   *
   * @summary Get contact ID by Mobile Push token
   */
  getContactIdByToken(metadata: types.GetContactIdByTokenMetadataParam): Promise<FetchResponse<200, types.GetContactIdByTokenResponse200>> {
    return this.core.fetch('/api/v1/contact/token/{app_uuid}/{token_id}/contactId', 'get', metadata);
  }

  /**
   * The method is used for getting the names of categories a contact subscribed for.
   *
   * @summary Get contact subscriptions
   */
  getContactSubscriptionCategories(metadata: types.GetContactSubscriptionCategoriesMetadataParam): Promise<FetchResponse<200, types.GetContactSubscriptionCategoriesResponse200>> {
    return this.core.fetch('/api/v1/contact/{id}/subscriptions', 'get', metadata);
  }

  /**
   * The method is used for updating the categories that a contact subscribed for.
   *
   * @summary Update contact subscriptions
   */
  changeContactSubscriptionCategories(body: types.ChangeContactSubscriptionCategoriesBodyParam, metadata: types.ChangeContactSubscriptionCategoriesMetadataParam): Promise<FetchResponse<200, types.ChangeContactSubscriptionCategoriesResponse200>> {
    return this.core.fetch('/api/v1/contact/{id}/subscriptions', 'put', body, metadata);
  }

  /**
   * The method returns the available information about the contact identified by the contact
   * ID.
   *
   * @summary Get contact
   */
  getContact(metadata: types.GetContactMetadataParam): Promise<FetchResponse<200, types.GetContactResponse200>> {
    return this.core.fetch('/api/v1/contact/{id}', 'get', metadata);
  }

  /**
   * The method is used to update the contact's data, except for the contact ID field.<br>In
   * case of updating a deleted contact, this contact is restored.
   *
   * @summary Update contact
   */
  updateContact(body: types.UpdateContactBodyParam, metadata: types.UpdateContactMetadataParam): Promise<FetchResponse<200, types.UpdateContactResponse200>>;
  updateContact(metadata: types.UpdateContactMetadataParam): Promise<FetchResponse<200, types.UpdateContactResponse200>>;
  updateContact(body?: types.UpdateContactBodyParam | types.UpdateContactMetadataParam, metadata?: types.UpdateContactMetadataParam): Promise<FetchResponse<200, types.UpdateContactResponse200>> {
    return this.core.fetch('/api/v1/contact/{id}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting a contact identified by contactID.
   *
   * @summary Delete contact
   */
  deleteContact_1(metadata: types.DeleteContact1MetadataParam): Promise<FetchResponse<200, types.DeleteContact1Response200>> {
    return this.core.fetch('/api/v1/contact/{id}', 'delete', metadata);
  }

  /**
   * The method returns recommendations for a contact based on the web
   * tracking.<br/><b>NOTE:</b> Version 2 API methods do not require escaping in nested JSON.
   *
   * @summary Contact recommendations based on web tracking
   */
  contactRecoms(metadata: types.ContactRecomsMetadataParam): Promise<FetchResponse<200, types.ContactRecomsResponse200>> {
    return this.core.fetch('/api/v2/contacts/recoms/{dataSourceId}', 'get', metadata);
  }

  /**
   * The method returns a list of catalogs. A catalog contains the list of additional fields
   * available for contacts in your organisation.
   *
   * @summary Get the list of catalogs
   */
  getAddressBooks(): Promise<FetchResponse<200, types.GetAddressBooksResponse200>> {
    return this.core.fetch('/api/v1/addressbooks', 'get');
  }

  /**
   * The method is used to search for Email messages using a part of their name or a tag. By
   * default, a rate limit of 500 requests per hour applies. <br/>The method returns a
   * maximum of 500 messages per request. <br/>The <b>TotalCount</b> header contains the
   * number of messages returned to the query.
   *
   * @summary Search for Email messages
   */
  searchEmails(metadata?: types.SearchEmailsMetadataParam): Promise<FetchResponse<200, types.SearchEmailsResponse200>> {
    return this.core.fetch('/api/v1/messages/email', 'get', metadata);
  }

  /**
   * The method is used for adding/updating the language version of a message identified by
   * the internal ID (for multilingual messages).
   *
   * @summary Add base Email message
   */
  addEmail(body: types.AddEmailBodyParam): Promise<FetchResponse<200, types.AddEmailResponse200>> {
    return this.core.fetch('/api/v1/messages/email', 'post', body);
  }

  /**
   * This method is used to get a link to view the Email message.
   *  By default, a rate limit of 500 requests per hour applies.
   *
   * @summary Get Email message view link
   */
  getEmailMessageViewLink(metadata: types.GetEmailMessageViewLinkMetadataParam): Promise<FetchResponse<200, types.GetEmailMessageViewLinkResponse200>> {
    return this.core.fetch('/api/v1/messages/email/{id}/viewLink', 'get', metadata);
  }

  /**
   * The method is used for sending a prepared message to one or many contacts. You can
   * create broadcasts for Email, SMS, Mobile Push, Web Push, Viber, Telegram bot
   * channels.<br/>You can parametrize the message for each contact individually.
   *
   * @summary Send prepared message
   */
  sendExtendedPreparedMessage(body: types.SendExtendedPreparedMessageBodyParam, metadata: types.SendExtendedPreparedMessageMetadataParam): Promise<FetchResponse<200, types.SendExtendedPreparedMessageResponse200>> {
    return this.core.fetch('/api/v1/message/{id}/smartsend', 'post', body, metadata);
  }

  /**
   * The method is used for getting the status of a single message.
   *
   * @summary Get single message status
   */
  getInstantMessagesStatus(metadata?: types.GetInstantMessagesStatusMetadataParam): Promise<FetchResponse<200, types.GetInstantMessagesStatusResponse200>> {
    return this.core.fetch('/api/v1/message/status', 'get', metadata);
  }

  /**
   * The method is used for sending an Email message to a contact. A new contact is created
   * if no contact with such email address exists.
   *
   * @summary Send Email message
   */
  sendEmail(body: types.SendEmailBodyParam): Promise<FetchResponse<200, types.SendEmailResponse200>> {
    return this.core.fetch('/api/v1/message/email', 'post', body);
  }

  /**
   * The method returns the content, title, and sender details of a message identified by the
   * internal ID – html and css separately.
   *  By default, a rate limit of 500 requests per hour applies.
   *
   * @summary Get Email message
   */
  getEmail(metadata: types.GetEmailMetadataParam): Promise<FetchResponse<200, types.GetEmailResponse200>> {
    return this.core.fetch('/api/v1/messages/email/{id}', 'get', metadata);
  }

  /**
   * The method is used for updating the basic Email message.
   *
   * @summary Update basic Email message
   */
  updateMessage(body: types.UpdateMessageBodyParam, metadata: types.UpdateMessageMetadataParam): Promise<FetchResponse<200, types.UpdateMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/email/{id}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting the basic Email message.
   *
   * @summary Delete basic Email message
   */
  deleteEmail(metadata: types.DeleteEmailMetadataParam): Promise<FetchResponse<200, types.DeleteEmailResponse200>> {
    return this.core.fetch('/api/v1/messages/email/{id}', 'delete', metadata);
  }

  /**
   * The method is used for updating or adding language versions for the basic Email message.
   *
   * @summary Add/update translated Email message
   */
  updateMessage_1(body: types.UpdateMessage1BodyParam, metadata: types.UpdateMessage1MetadataParam): Promise<FetchResponse<200, types.UpdateMessage1Response200>> {
    return this.core.fetch('/api/v1/messages/email/{id}/{language}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting the translation of the basic Email message.
   *
   * @summary Delete translated Email message
   */
  deleteEmail_1(metadata: types.DeleteEmail1MetadataParam): Promise<FetchResponse<200, types.DeleteEmail1Response200>> {
    return this.core.fetch('/api/v1/messages/email/{id}/{language}', 'delete', metadata);
  }

  /**
   * The method is used to search for Mobile Push messages using a part of name or a tag.
   *  By default, a rate limit of 500 requests per hour applies <br/>The method returns a
   * maximum of 500 messages per request. <br/>The <b>TotalCount</b> header contains the
   * number of messages returned by the query
   *
   * @summary Search for Mobile Push messages
   */
  searchMobPushMessages(metadata?: types.SearchMobPushMessagesMetadataParam): Promise<FetchResponse<200, types.SearchMobPushMessagesResponse200>> {
    return this.core.fetch('/api/v1/messages/mobilepush', 'get', metadata);
  }

  /**
   * The method is used for creating new Mobile Push message.
   *
   * @summary Add base Mobile Push message
   */
  addMobilePushMessage(body: types.AddMobilePushMessageBodyParam): Promise<FetchResponse<200, types.AddMobilePushMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/mobilepush', 'post', body);
  }

  /**
   * The method returns Mobile Push message including language versions.
   *  By default, a rate limit of 500 requests per hour applies.
   *
   * @summary Get a Mobile Push message
   */
  getMobilePushMessage(metadata: types.GetMobilePushMessageMetadataParam): Promise<FetchResponse<200, types.GetMobilePushMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/mobilepush/{id}', 'get', metadata);
  }

  /**
   * The method is used for updating the base Mobile Push message.
   *
   * @summary Update base Mobile Push message
   */
  updateBaseMobPushMessage(body: types.UpdateBaseMobPushMessageBodyParam, metadata: types.UpdateBaseMobPushMessageMetadataParam): Promise<FetchResponse<200, types.UpdateBaseMobPushMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/mobilepush/{id}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting the base Mobile Push message.
   *
   * @summary Delete base Mobile Push message
   */
  deleteMobilePushMessage(metadata: types.DeleteMobilePushMessageMetadataParam): Promise<FetchResponse<200, types.DeleteMobilePushMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/mobilepush/{id}', 'delete', metadata);
  }

  /**
   * The method is used for updating or adding language versions for the basic Mobile Push
   * message.
   *
   * @summary Add/update translated Mobile Push message
   */
  updateTranslatedMobilePushMessage(body: types.UpdateTranslatedMobilePushMessageBodyParam, metadata: types.UpdateTranslatedMobilePushMessageMetadataParam): Promise<FetchResponse<200, types.UpdateTranslatedMobilePushMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/mobilepush/{id}/{language}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting the language version of the base Mobile Push message.
   *
   * @summary Delete language version of Mobile Push message
   */
  deleteTranslatedMobilePushMessage(metadata: types.DeleteTranslatedMobilePushMessageMetadataParam): Promise<FetchResponse<200, types.DeleteTranslatedMobilePushMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/mobilepush/{id}/{language}', 'delete', metadata);
  }

  /**
   * The method is used to search for Viber messages using a part of name or a tag.
   *  By default, a rate limit of 500 requests per hour applies. <br/>The method returns a
   * maximum of 500 messages per request.<br/>The <b>TotalCount</b> header contains the
   * number of messages returned by the query
   *
   * @summary Search for Viber messages
   */
  searchViberMessages(metadata?: types.SearchViberMessagesMetadataParam): Promise<FetchResponse<200, types.SearchViberMessagesResponse200>> {
    return this.core.fetch('/api/v1/messages/viber', 'get', metadata);
  }

  /**
   * The method is used for creating base Viber message.
   *
   * @summary Add base Viber message
   */
  addViberMessage(body: types.AddViberMessageBodyParam): Promise<FetchResponse<200, types.AddViberMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/viber', 'post', body);
  }

  /**
   * The method returns Viber message found by ID.
   *  By default, a rate limit of 500 requests per hour applies.
   *
   * @summary Get the Viber message
   */
  getViberMessage(metadata: types.GetViberMessageMetadataParam): Promise<FetchResponse<200, types.GetViberMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/viber/{id}', 'get', metadata);
  }

  /**
   * The method is used for updating base Viber message.
   *
   * @summary Update base Viber message
   */
  updateBaseViberMessage(body: types.UpdateBaseViberMessageBodyParam, metadata: types.UpdateBaseViberMessageMetadataParam): Promise<FetchResponse<200, types.UpdateBaseViberMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/viber/{id}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting base Viber message.
   *
   * @summary Delete Viber message
   */
  deleteViberMessage(metadata: types.DeleteViberMessageMetadataParam): Promise<FetchResponse<200, types.DeleteViberMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/viber/{id}', 'delete', metadata);
  }

  /**
   * The method is used for updating language version of base Viber message.
   *
   * @summary Update translated Viber message
   */
  updateTranslateViberMessage(body: types.UpdateTranslateViberMessageBodyParam, metadata: types.UpdateTranslateViberMessageMetadataParam): Promise<FetchResponse<200, types.UpdateTranslateViberMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/viber/{id}/{language}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting language version of base Viber message.
   *
   * @summary Delete translated Viber message
   */
  deleteTranslatedViberMessage(metadata: types.DeleteTranslatedViberMessageMetadataParam): Promise<FetchResponse<200, types.DeleteTranslatedViberMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/viber/{id}/{language}', 'delete', metadata);
  }

  /**
   * The method is used to search for mobile App Inbox messages using a part of the name or a
   * tag. <br/>The method returns a maximum of 500 messages per request.<br/>The
   * <b>TotalCount</b> header contains the number of messages returned by the query.
   *
   * @summary Search for App Inbox messages
   */
  searchAppInboxMessages(metadata?: types.SearchAppInboxMessagesMetadataParam): Promise<FetchResponse<200, types.SearchAppInboxMessagesResponse200>> {
    return this.core.fetch('/api/v1/messages/appinbox', 'get', metadata);
  }

  /**
   * The method is used for creating basic App Inbox messages.
   *
   * @summary Add base App Inbox message
   */
  addAppInboxMessage(body: types.AddAppInboxMessageBodyParam): Promise<FetchResponse<200, types.AddAppInboxMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/appinbox', 'post', body);
  }

  /**
   * The method returns the App Inbox message found using its ID.
   *  By default, a rate limit of 500 requests per hour applies.
   *
   * @summary Get the App Inbox message
   */
  getAppInboxMessage(metadata: types.GetAppInboxMessageMetadataParam): Promise<FetchResponse<200, types.GetAppInboxMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/appinbox/{id}', 'get', metadata);
  }

  /**
   * The method is used for updating the base App Inbox message.
   *
   * @summary Update the base App Inbox message
   */
  updateBaseAppInboxMessage(body: types.UpdateBaseAppInboxMessageBodyParam, metadata: types.UpdateBaseAppInboxMessageMetadataParam): Promise<FetchResponse<200, types.UpdateBaseAppInboxMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/appinbox/{id}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting the base App Inbox message.
   *
   * @summary Delete App Inbox message
   */
  deleteAppInboxMessage(metadata: types.DeleteAppInboxMessageMetadataParam): Promise<FetchResponse<200, types.DeleteAppInboxMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/appinbox/{id}', 'delete', metadata);
  }

  /**
   * The method is used for updating or adding language versions for the basic App Inbox
   * message.
   *
   * @summary Add/update translated App Inbox message
   */
  updateTranslatedAppInboxMessage(body: types.UpdateTranslatedAppInboxMessageBodyParam, metadata: types.UpdateTranslatedAppInboxMessageMetadataParam): Promise<FetchResponse<200, types.UpdateTranslatedAppInboxMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/appinbox/{id}/{language}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting the language version of the basic App Inbox message.
   *
   * @summary Delete translated App Inbox message
   */
  deleteTranslatedAppInboxMessage(metadata: types.DeleteTranslatedAppInboxMessageMetadataParam): Promise<FetchResponse<200, types.DeleteTranslatedAppInboxMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/appinbox/{id}/{language}', 'delete', metadata);
  }

  /**
   * The method is used to search for Telegram bot messages using a part of name or a tag.
   *  By default, a rate limit of 500 requests per hour applies. <br/>The method returns a
   * maximum of 500 messages per request. <br/>The <b>TotalCount</b> header contains the
   * number of messages returned by the query.
   *
   * @summary Search for Telegram bot messages
   */
  searchTelegramBotMessages(metadata?: types.SearchTelegramBotMessagesMetadataParam): Promise<FetchResponse<200, types.SearchTelegramBotMessagesResponse200>> {
    return this.core.fetch('/api/v1/messages/telegram', 'get', metadata);
  }

  /**
   * The method is used for creating basic Telegram bot messages.
   *
   * @summary Add base Telegram bot message
   */
  addTelegramBotMessage(body: types.AddTelegramBotMessageBodyParam): Promise<FetchResponse<200, types.AddTelegramBotMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/telegram', 'post', body);
  }

  /**
   * The method returns the Telegram bot message found using its ID.
   *  By default, a rate limit of 500 requests per hour applies.
   *
   * @summary Get the app Telegram bot message
   */
  getTelegramBotMessage(metadata: types.GetTelegramBotMessageMetadataParam): Promise<FetchResponse<200, types.GetTelegramBotMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/telegram/{id}', 'get', metadata);
  }

  /**
   * The method is used for updating the base Telegram bot message.
   *
   * @summary Update base Telegram bot message
   */
  updateBaseTelegramBotMessage(body: types.UpdateBaseTelegramBotMessageBodyParam, metadata: types.UpdateBaseTelegramBotMessageMetadataParam): Promise<FetchResponse<200, types.UpdateBaseTelegramBotMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/telegram/{id}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting the base Telegram bot message.
   *
   * @summary Delete Telegram bot message
   */
  deleteTelegramBotMessage(metadata: types.DeleteTelegramBotMessageMetadataParam): Promise<FetchResponse<200, types.DeleteTelegramBotMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/telegram/{id}', 'delete', metadata);
  }

  /**
   * The method is used for updating or adding language versions for the basic Telegram
   * message.
   *
   * @summary Add/update translated Telegram message
   */
  updateTranslatedTelegramBotMessage(body: types.UpdateTranslatedTelegramBotMessageBodyParam, metadata: types.UpdateTranslatedTelegramBotMessageMetadataParam): Promise<FetchResponse<200, types.UpdateTranslatedTelegramBotMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/telegram/{id}/{language}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting the language version of the basic Telegram bot message.
   *
   * @summary Delete translated Telegram bot message
   */
  deleteTranslatedTelegramBotMessage(metadata: types.DeleteTranslatedTelegramBotMessageMetadataParam): Promise<FetchResponse<200, types.DeleteTranslatedTelegramBotMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/telegram/{id}/{language}', 'delete', metadata);
  }

  /**
   * The method is used for receiving the status of a Mobile Push message using
   * interaction_id.<br/>This ID is sent along with data in a Mobile Push
   * message.<br/><b>Example:</b> "es_interaction_id":
   * "2E2E831C-486C-41F9-8E8D-BCD6B7A51A7A".
   *
   * @summary Update interaction status
   */
  registerInteractionStatus(body: types.RegisterInteractionStatusBodyParam, metadata: types.RegisterInteractionStatusMetadataParam): Promise<FetchResponse<number, types.RegisterInteractionStatusResponseDefault>>;
  registerInteractionStatus(metadata: types.RegisterInteractionStatusMetadataParam): Promise<FetchResponse<number, types.RegisterInteractionStatusResponseDefault>>;
  registerInteractionStatus(body?: types.RegisterInteractionStatusBodyParam | types.RegisterInteractionStatusMetadataParam, metadata?: types.RegisterInteractionStatusMetadataParam): Promise<FetchResponse<number, types.RegisterInteractionStatusResponseDefault>> {
    return this.core.fetch('/api/v1/interactions/{interaction_id}/status', 'put', body, metadata);
  }

  /**
   * The method returns content, title, sender and text of an SMS identified by its internal
   * SMS message ID.
   *  By default, a rate limit of 500 requests per hour applies.
   *
   * @summary Get SMS message
   */
  getSms(metadata: types.GetSmsMetadataParam): Promise<FetchResponse<200, types.GetSmsResponse200>> {
    return this.core.fetch('/api/v1/messages/sms/{id}', 'get', metadata);
  }

  /**
   * The method is used for updating the base SMS message.
   *
   * @summary Update base SMS message
   */
  updateBaseSmsMessage(body: types.UpdateBaseSmsMessageBodyParam, metadata: types.UpdateBaseSmsMessageMetadataParam): Promise<FetchResponse<200, types.UpdateBaseSmsMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/sms/{id}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting the base SMS message.
   *
   * @summary Delete SMS message
   */
  deleteSmsMessage(metadata: types.DeleteSmsMessageMetadataParam): Promise<FetchResponse<200, types.DeleteSmsMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/sms/{id}', 'delete', metadata);
  }

  /**
   * The method is used for updating the language version of SMS message.
   *
   * @summary Update translated SMS message
   */
  updateTranslateSmsMessage(body: types.UpdateTranslateSmsMessageBodyParam, metadata: types.UpdateTranslateSmsMessageMetadataParam): Promise<FetchResponse<200, types.UpdateTranslateSmsMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/sms/{id}/{language}', 'put', body, metadata);
  }

  /**
   * The method is used for deleting the language version of the basic SMS message.
   *
   * @summary Delete translated SMS message
   */
  deleteTranslatedSmsMessage(metadata: types.DeleteTranslatedSmsMessageMetadataParam): Promise<FetchResponse<200, types.DeleteTranslatedSmsMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/sms/{id}/{language}', 'delete', metadata);
  }

  /**
   * The method is used for sending an SMS message to a contact. A new contact is created if
   * no contact with such phone number exists.
   *
   * @summary Send SMS message
   */
  sendSMS(body: types.SendSmsBodyParam): Promise<FetchResponse<200, types.SendSmsResponse200>> {
    return this.core.fetch('/api/v1/message/sms', 'post', body);
  }

  /**
   * The method is used to search for SMS messages using a part of their names or a tag.
   *  By default, a rate limit of 500 requests per hour applies. <br/>The method returns a
   * maximum of 500 messages per request. <br/>The <b>TotalCount</b> header contains the
   * number of messages returned by the query.<br/>
   *
   * @summary Search for SMS messages
   */
  searchSms(metadata?: types.SearchSmsMetadataParam): Promise<FetchResponse<200, types.SearchSmsResponse200>> {
    return this.core.fetch('/api/v1/messages/sms', 'get', metadata);
  }

  /**
   * The method is used for creating basic SMS messages.
   *
   * @summary Add base SMS message
   */
  addSmsMessage(body: types.AddSmsMessageBodyParam): Promise<FetchResponse<200, types.AddSmsMessageResponse200>> {
    return this.core.fetch('/api/v1/messages/sms', 'post', body);
  }

  /**
   * The method is used for sending a Viber message to a contact. A new contact is created if
   * no contact with such phone number exists.
   *
   * @summary Send Viber message
   */
  sendViber(body: types.SendViberBodyParam): Promise<FetchResponse<200, types.SendViberResponse200>> {
    return this.core.fetch('/api/v1/message/viber', 'post', body);
  }

  /**
   * The method is used for getting a list of broadcasts.
   *
   * @summary Get broadcasts
   */
  findBroadcasts(metadata?: types.FindBroadcastsMetadataParam): Promise<FetchResponse<200, types.FindBroadcastsResponse200>> {
    return this.core.fetch('/api/v1/broadcasts', 'get', metadata);
  }

  /**
   * The method is used for creating broadcasts for Email, SMS, Mobile Push, Web Push, Viber,
   * Telegram channels.
   *
   * @summary Create broadcast
   */
  createBroadcast(body: types.CreateBroadcastBodyParam): Promise<FetchResponse<200, types.CreateBroadcastResponse200>> {
    return this.core.fetch('/api/v1/broadcast', 'post', body);
  }

  /**
   * The method is used for getting broadcast information.
   *
   * @summary Get broadcast info
   */
  getBroadcast(metadata: types.GetBroadcastMetadataParam): Promise<FetchResponse<200, types.GetBroadcastResponse200>> {
    return this.core.fetch('/api/v1/broadcast/{broadcast_id}', 'get', metadata);
  }

  /**
   * The method is used for cancelling a scheduled broadcast.
   *
   * @summary Cancel scheduled broadcast
   */
  deleteBroadcast(metadata: types.DeleteBroadcastMetadataParam): Promise<FetchResponse<number, types.DeleteBroadcastResponseDefault>> {
    return this.core.fetch('/api/v1/broadcast/{broadcast_id}', 'delete', metadata);
  }

  /**
   * The method is used for getting SMS interfaces (alpha names).
   *
   * @summary Get SMS interfaces
   */
  getSmsInterfaces(): Promise<FetchResponse<200, types.GetSmsInterfacesResponse200>> {
    return this.core.fetch('/api/v1/interfaces/sms', 'get');
  }

  /**
   * The method is used for getting Email interfaces (sender names).
   *
   * @summary Get Email interfaces
   */
  getEmailInterfaces(): Promise<FetchResponse<200, types.GetEmailInterfacesResponse200>> {
    return this.core.fetch('/api/v1/interfaces/email', 'get');
  }

  /**
   * The method returns a list of all available promotional codes as JSON string.
   *
   * @summary Get promotional codes
   */
  getPromocodes(metadata?: types.GetPromocodesMetadataParam): Promise<FetchResponse<200, types.GetPromocodesResponse200>> {
    return this.core.fetch('/api/v1/promocodes', 'get', metadata);
  }

  /**
   * The method is used for uploading promo codes from a JSON file.<br>Existing promotional
   * codes are updated.
   *
   * @summary Upload promotional codes in JSON format
   */
  insertPromoCodes_1(body: types.InsertPromoCodes1BodyParam, metadata?: types.InsertPromoCodes1MetadataParam): Promise<FetchResponse<200, types.InsertPromoCodes1Response200>> {
    return this.core.fetch('/api/v1/promocodes', 'post', body, metadata);
  }

  /**
   * The method returns the number of available promo codes.
   *
   * @summary Get the number of available promotional codes
   */
  getPromocodesCount(metadata?: types.GetPromocodesCountMetadataParam): Promise<FetchResponse<number, types.GetPromocodesCountResponseDefault>> {
    return this.core.fetch('/api/v1/promocodes/count', 'get', metadata);
  }

  /**
   * The method returns subscription categories for the organization.
   *
   * @summary Get organization subscriptions
   */
  getSubscriptionCategories(): Promise<FetchResponse<200, types.GetSubscriptionCategoriesResponse200>> {
    return this.core.fetch('/api/v1/subscriptions', 'get');
  }

  /**
   * The method is used for retrieving the preprocessor file uploading session status using
   * the asynchronous session identifier.
   *
   * @summary Get preprocessor file status
   */
  preprocessorFileStatus(metadata: types.PreprocessorFileStatusMetadataParam): Promise<FetchResponse<number, types.PreprocessorFileStatusResponseDefault>> {
    return this.core.fetch('/api/v1/preprocessor/file/{id}/status', 'get', metadata);
  }

  /**
   * The method is used for uploading a file for the preprocessor from an external
   * repository.
   *
   * @summary Upload file for preprocessor
   */
  uploadPreprocessorFile(body: types.UploadPreprocessorFileBodyParam): Promise<FetchResponse<200, types.UploadPreprocessorFileResponse200>> {
    return this.core.fetch('/api/v1/preprocessor/file/upload', 'post', body);
  }

  /**
   * The methods updates the data of a preprocessor file uploaded using the Upload file for
   * preprocessor method.<br/>To update the file, use the <b>fileId</b> value returned by the
   * <a href="https://docs.esputnik.com/reference/uploadpreprocessorfile-1">Upload file for
   * preprocessor</a> method in its response.
   *
   * @summary Update file for preprocessor
   */
  updatePreprocessorFile(body: types.UpdatePreprocessorFileBodyParam, metadata: types.UpdatePreprocessorFileMetadataParam): Promise<FetchResponse<200, types.UpdatePreprocessorFileResponse200>> {
    return this.core.fetch('/api/v1/preprocessor/file/{id}', 'post', body, metadata);
  }

  /**
   * The method is used for generating events in the account to be used for starting a
   * workflow or being taken into account for segmentation.<br/>Max. size of content for
   * events sent in the request body is 20 kB.<br/>To learn more, read <a
   * href="https://docs.esputnik.com/docs/sending-orders-via-api">Order management via
   * events.</a>
   *
   * @summary Generate events v1
   */
  registerEvent(body: types.RegisterEventBodyParam): Promise<FetchResponse<number, types.RegisterEventResponseDefault>> {
    return this.core.fetch('/api/v1/event', 'post', body);
  }

  /**
   * The method is used for transferring the available event data from your CRM or other data
   * store to our system.<br/>The workflows are not launched for these events. You can send
   * up to 500 events per a request.<br/><a
   * href="https://docs.esputnik.com/docs/sending-past-events">Learn more.</a>
   *
   * @summary Generate past events V1
   */
  sendHistoryEvents(body?: types.SendHistoryEventsBodyParam): Promise<FetchResponse<200, types.SendHistoryEventsResponse200>> {
    return this.core.fetch('/api/v1/past_events', 'post', body);
  }

  /**
   * The method is used for deleting events occurred during selected period.
   *
   * @summary Delete events
   */
  removeHistoryEvents(body?: types.RemoveHistoryEventsBodyParam): Promise<FetchResponse<number, types.RemoveHistoryEventsResponseDefault>> {
    return this.core.fetch('/api/v1/past_events', 'delete', body);
  }

  /**
   * Sends any backend <a
   * href="https://docs.esputnik.com/reference/how-to-use-the-generate-event-api-resource">events</a>
   * from websites and mobile apps to our system. Secure for sensitive data.For sending
   * frontend events, mobile apps should use <a
   * href="https://docs.esputnik.com/reference/integrating-your-app-with-esputnik">SDK</a>.The
   * request example is available <a
   * href="https://docs.esputnik.com/reference/abandonedcart-event-example">at the
   * link</a>.<ul><li><b>NOTE:</b> The maximum size of event data in the request body is
   * <b>20 KB</b>.</li></ul>
   *
   * @summary Generate event v2
   */
  registerEvent_1(body: types.RegisterEvent1BodyParam): Promise<FetchResponse<number, types.RegisterEvent1ResponseDefault>> {
    return this.core.fetch('/api/v2/event', 'post', body);
  }

  /**
   * The method is used for transferring the available event data from your CRM or other data
   * store to our system.<br/>Workflows are not launched for these events. You can send up to
   * 500 events per a request. <br/> <b>NOTE:</b> Version 2 API methods do not require
   * escaping in nested JSON. <br/><a
   * href="https://docs.esputnik.com/docs/sending-past-events">Learn more.</a>
   *
   * @summary Generate past events V2
   */
  sendHistoryEvents_1(body?: types.SendHistoryEvents1BodyParam): Promise<FetchResponse<200, types.SendHistoryEvents1Response200>> {
    return this.core.fetch('/api/v2/past_events', 'post', body);
  }

  /**
   * The method is used for generating a token for bearer authentication. Use the token only
   * if the basic authentication is not appropriate for you.<br>Available methods for token
   * authorization:<br><i>POST /v1/event</i><br/><i>POST /v1/past_events</i><br/><i>DELETE
   * /v1/past_events</i><br/>
   *
   * @summary Generate API token
   */
  generateApiKey(): Promise<FetchResponse<200, types.GenerateApiKeyResponse200>> {
    return this.core.fetch('/api/v1/auth/token', 'post');
  }

  /**
   * The method returns the account name.
   *
   * @summary Get account info
   */
  getAccountInfo(): Promise<FetchResponse<200, types.GetAccountInfoResponse200>> {
    return this.core.fetch('/api/v1/account/info', 'get');
  }

  /**
   * The method returns the balance for the account.
   *
   * @summary Get organization balance
   */
  getUserOrganisationBalance(): Promise<FetchResponse<200, types.GetUserOrganisationBalanceResponse200>> {
    return this.core.fetch('/api/v1/balance', 'get');
  }

  /**
   * The method returns the billing history of the account.
   *
   * @summary Get organization billing history
   */
  getOrganisationBalanceHistory(metadata?: types.GetOrganisationBalanceHistoryMetadataParam): Promise<FetchResponse<200, types.GetOrganisationBalanceHistoryResponse200>> {
    return this.core.fetch('/api/v1/balance/history', 'get', metadata);
  }

  /**
   * The method is used for transferring orders.<br/>To learn more, read <a
   * href="https://docs.esputnik.com/docs/add-orders-api-method-for-order-transferring">Order
   * Transfer Using the Generate event API Method.</a>
   *
   * @summary Add orders
   */
  ordersBulkInsert(body?: types.OrdersBulkInsertBodyParam): Promise<FetchResponse<200, types.OrdersBulkInsertResponse200>> {
    return this.core.fetch('/api/v1/orders', 'post', body);
  }

  /**
   * The method returns the contact activity on subscriptions.
   *
   * @summary Get contacts activity
   */
  contactActivity(metadata: types.ContactActivityMetadataParam): Promise<FetchResponse<200, types.ContactActivityResponse200>> {
    return this.core.fetch('/api/v2/contacts/activity', 'get', metadata);
  }

  /**
   * The method returns the contact's message history.<br/>Supported media types: Email, SMS,
   * Viber, Mobile Push, Web Push, App Inbox, Telegram.
   *
   * @summary Get contact's message history
   */
  contactMessages(metadata: types.ContactMessagesMetadataParam): Promise<FetchResponse<200, types.ContactMessagesResponse200>> {
    return this.core.fetch('/api/v2/contacts/messages', 'get', metadata);
  }

  /**
   * The method returns activity status of the mobile token: {"active":true} or
   * {"active":false}.
   *
   * @summary Get token activity
   */
  getTokenActivated(metadata: types.GetTokenActivatedMetadataParam): Promise<FetchResponse<200, types.GetTokenActivatedResponse200>> {
    return this.core.fetch('/api/v1/contact/token/activated/{app_uuid}/{token_id}', 'get', metadata);
  }

  /**
   * The method is used for changing activity status of the mobile token.
   *
   * @summary Change token activity
   */
  changeTokenActivated(body: types.ChangeTokenActivatedBodyParam, metadata: types.ChangeTokenActivatedMetadataParam): Promise<FetchResponse<200, types.ChangeTokenActivatedResponse200>>;
  changeTokenActivated(metadata: types.ChangeTokenActivatedMetadataParam): Promise<FetchResponse<200, types.ChangeTokenActivatedResponse200>>;
  changeTokenActivated(body?: types.ChangeTokenActivatedBodyParam | types.ChangeTokenActivatedMetadataParam, metadata?: types.ChangeTokenActivatedMetadataParam): Promise<FetchResponse<200, types.ChangeTokenActivatedResponse200>> {
    return this.core.fetch('/api/v1/contact/token/activated/{app_uuid}/{token_id}', 'put', body, metadata);
  }

  /**
   * The method is used for adding application tokens.
   *
   * @summary Add application tokens
   */
  addAppTokens(body: types.AddAppTokensBodyParam, metadata: types.AddAppTokensMetadataParam): Promise<FetchResponse<200, types.AddAppTokensResponse200>>;
  addAppTokens(metadata: types.AddAppTokensMetadataParam): Promise<FetchResponse<200, types.AddAppTokensResponse200>>;
  addAppTokens(body?: types.AddAppTokensBodyParam | types.AddAppTokensMetadataParam, metadata?: types.AddAppTokensMetadataParam): Promise<FetchResponse<200, types.AddAppTokensResponse200>> {
    return this.core.fetch('/api/v1/apps/{app_uuid}/tokens', 'post', body, metadata);
  }

  /**
   * The method mutes notifications to Telegram users having tokens. <a
   * href="https://docs.esputnik.com/docs/muting-or-unmuting-telegram-notifications-for-users#muting-notifications">Read
   * more.</a>
   *
   * @summary Mute application tokens
   */
  muteAppToken(body: types.MuteAppTokenBodyParam, metadata: types.MuteAppTokenMetadataParam): Promise<FetchResponse<200, types.MuteAppTokenResponse200>> {
    return this.core.fetch('/api/v1/apps/{app_uuid}/token/mute', 'post', body, metadata);
  }

  /**
   * The method unmutes notifications to Telegram users having tokens. <a
   * href="https://docs.esputnik.com/docs/muting-or-unmuting-telegram-notifications-for-users#unmuting-notifications">Read
   * more.</a>
   *
   * @summary Unmute application tokens
   */
  unmuteAppToken(body: types.UnmuteAppTokenBodyParam, metadata: types.UnmuteAppTokenMetadataParam): Promise<FetchResponse<200, types.UnmuteAppTokenResponse200>> {
    return this.core.fetch('/api/v1/apps/{app_uuid}/token/unmute', 'post', body, metadata);
  }

  /**
   * The method returns your organization's domain. The response is empty if no domain is
   * found.
   *
   * @summary Get domain
   */
  getDomains(): Promise<FetchResponse<200, types.GetDomainsResponse200>> {
    return this.core.fetch('/api/v1/site/domains', 'get');
  }

  /**
   * The method registers the domain sent in the body params for use in web tracking or
   * widgets.<br>Only one domain can be registered per organization.
   *
   * @summary Add domain
   */
  createDomain(body: types.CreateDomainBodyParam): Promise<FetchResponse<number, unknown>> {
    return this.core.fetch('/api/v1/site/domains', 'post', body);
  }

  /**
   * The method returns the script for your account.<br>The domain must exist for an
   * organization before getting a script.<br>It can be used for plugins that automatically
   * install the script on the site and require the API endpoint for getting the script.
   *
   * @summary Get script
   */
  getScript(): Promise<FetchResponse<number, types.GetScriptResponseDefault>> {
    return this.core.fetch('/api/v1/site/script', 'get');
  }

  getWebPushDomains(): Promise<FetchResponse<number, types.GetWebPushDomainsResponseDefault>> {
    return this.core.fetch('/api/v1/site/webpush/domains', 'get');
  }

  addWebPushDomain(body?: types.AddWebPushDomainBodyParam): Promise<FetchResponse<number, types.AddWebPushDomainResponseDefault>> {
    return this.core.fetch('/api/v1/site/webpush/domains', 'post', body);
  }

  deleteWebPushDomain(metadata?: types.DeleteWebPushDomainMetadataParam): Promise<FetchResponse<number, types.DeleteWebPushDomainResponseDefault>> {
    return this.core.fetch('/api/v1/site/webpush/domains', 'delete', metadata);
  }

  /**
   * Get product feeds configuration
   *
   */
  getProductFeedsConfiguration(): Promise<FetchResponse<200, types.GetProductFeedsConfigurationResponse200>> {
    return this.core.fetch('/api/v1/products/config', 'get');
  }

  /**
   * Configure product feeds
   *
   */
  configureProductFeeds(body?: types.ConfigureProductFeedsBodyParam): Promise<FetchResponse<200, types.ConfigureProductFeedsResponse200>> {
    return this.core.fetch('/api/v1/products/config', 'post', body);
  }

  getWebPushScript(metadata?: types.GetWebPushScriptMetadataParam): Promise<FetchResponse<number, types.GetWebPushScriptResponseDefault>> {
    return this.core.fetch('/api/v1/site/webpush/script', 'get', metadata);
  }
}

const createSDK = (() => { return new SDK(); })()
;

export default createSDK;

export type { AddAppInboxMessageBodyParam, AddAppInboxMessageResponse200, AddAppTokensBodyParam, AddAppTokensMetadataParam, AddAppTokensResponse200, AddContactBodyParam, AddContactResponse200, AddEmailBodyParam, AddEmailResponse200, AddMobilePushMessageBodyParam, AddMobilePushMessageResponse200, AddSmsMessageBodyParam, AddSmsMessageResponse200, AddTelegramBotMessageBodyParam, AddTelegramBotMessageResponse200, AddToUnsubscribedBodyParam, AddToUnsubscribedResponseDefault, AddViberMessageBodyParam, AddViberMessageResponse200, AddWebPushDomainBodyParam, AddWebPushDomainResponseDefault, AttachContactsToGroupBodyParam, AttachContactsToGroupMetadataParam, AttachContactsToGroupResponse200, ChangeContactSubscriptionCategoriesBodyParam, ChangeContactSubscriptionCategoriesMetadataParam, ChangeContactSubscriptionCategoriesResponse200, ChangeTokenActivatedBodyParam, ChangeTokenActivatedMetadataParam, ChangeTokenActivatedResponse200, ConfigureProductFeedsBodyParam, ConfigureProductFeedsResponse200, ContactActivityMetadataParam, ContactActivityResponse200, ContactMessagesMetadataParam, ContactMessagesResponse200, ContactRecomsMetadataParam, ContactRecomsResponse200, ContactsBulkUpdateBodyParam, ContactsBulkUpdateResponse200, CreateBroadcastBodyParam, CreateBroadcastResponse200, CreateDomainBodyParam, DeleteAppInboxMessageMetadataParam, DeleteAppInboxMessageResponse200, DeleteBroadcastMetadataParam, DeleteBroadcastResponseDefault, DeleteContact1MetadataParam, DeleteContact1Response200, DeleteContactMetadataParam, DeleteContactResponseDefault, DeleteEmail1MetadataParam, DeleteEmail1Response200, DeleteEmailMetadataParam, DeleteEmailResponse200, DeleteFromUnsubscribedBodyParam, DeleteFromUnsubscribedResponseDefault, DeleteMobilePushMessageMetadataParam, DeleteMobilePushMessageResponse200, DeleteSmsMessageMetadataParam, DeleteSmsMessageResponse200, DeleteTelegramBotMessageMetadataParam, DeleteTelegramBotMessageResponse200, DeleteTranslatedAppInboxMessageMetadataParam, DeleteTranslatedAppInboxMessageResponse200, DeleteTranslatedMobilePushMessageMetadataParam, DeleteTranslatedMobilePushMessageResponse200, DeleteTranslatedSmsMessageMetadataParam, DeleteTranslatedSmsMessageResponse200, DeleteTranslatedTelegramBotMessageMetadataParam, DeleteTranslatedTelegramBotMessageResponse200, DeleteTranslatedViberMessageMetadataParam, DeleteTranslatedViberMessageResponse200, DeleteViberMessageMetadataParam, DeleteViberMessageResponse200, DeleteWebPushDomainMetadataParam, DeleteWebPushDomainResponseDefault, DetachContactsFromGroupBodyParam, DetachContactsFromGroupMetadataParam, DetachContactsFromGroupResponse200, FileContactsBulkUpdateBodyParam, FileContactsBulkUpdateResponse200, FindBroadcastsMetadataParam, FindBroadcastsResponse200, GenerateApiKeyResponse200, GetAccountInfoResponse200, GetAddressBooksResponse200, GetAppInboxMessageMetadataParam, GetAppInboxMessageResponse200, GetBroadcastMetadataParam, GetBroadcastResponse200, GetContactEmailsMetadataParam, GetContactEmailsResponse200, GetContactIdByTokenMetadataParam, GetContactIdByTokenResponse200, GetContactMetadataParam, GetContactResponse200, GetContactSubscriptionCategoriesMetadataParam, GetContactSubscriptionCategoriesResponse200, GetDomainsResponse200, GetEmailInterfacesResponse200, GetEmailMessageViewLinkMetadataParam, GetEmailMessageViewLinkResponse200, GetEmailMetadataParam, GetEmailResponse200, GetGroupContactsMetadataParam, GetGroupContactsResponse200, GetImportSessionStatusMetadataParam, GetImportSessionStatusResponse200, GetInstantMessagesStatusMetadataParam, GetInstantMessagesStatusResponse200, GetMobilePushMessageMetadataParam, GetMobilePushMessageResponse200, GetOrganisationBalanceHistoryMetadataParam, GetOrganisationBalanceHistoryResponse200, GetProductFeedsConfigurationResponse200, GetPromocodesCountMetadataParam, GetPromocodesCountResponseDefault, GetPromocodesMetadataParam, GetPromocodesResponse200, GetScriptResponseDefault, GetSmsInterfacesResponse200, GetSmsMetadataParam, GetSmsResponse200, GetSubscriptionCategoriesResponse200, GetTelegramBotMessageMetadataParam, GetTelegramBotMessageResponse200, GetTokenActivatedMetadataParam, GetTokenActivatedResponse200, GetUserOrganisationBalanceResponse200, GetViberMessageMetadataParam, GetViberMessageResponse200, GetWebPushDomainsResponseDefault, GetWebPushScriptMetadataParam, GetWebPushScriptResponseDefault, InsertPromoCodes1BodyParam, InsertPromoCodes1MetadataParam, InsertPromoCodes1Response200, MuteAppTokenBodyParam, MuteAppTokenMetadataParam, MuteAppTokenResponse200, OrdersBulkInsertBodyParam, OrdersBulkInsertResponse200, PreprocessorFileStatusMetadataParam, PreprocessorFileStatusResponseDefault, RegisterEvent1BodyParam, RegisterEvent1ResponseDefault, RegisterEventBodyParam, RegisterEventResponseDefault, RegisterInteractionStatusBodyParam, RegisterInteractionStatusMetadataParam, RegisterInteractionStatusResponseDefault, RemoveHistoryEventsBodyParam, RemoveHistoryEventsResponseDefault, SearchAppInboxMessagesMetadataParam, SearchAppInboxMessagesResponse200, SearchContactsMetadataParam, SearchContactsResponse200, SearchEmailsMetadataParam, SearchEmailsResponse200, SearchGroupsMetadataParam, SearchGroupsResponse200, SearchMobPushMessagesMetadataParam, SearchMobPushMessagesResponse200, SearchSmsMetadataParam, SearchSmsResponse200, SearchTelegramBotMessagesMetadataParam, SearchTelegramBotMessagesResponse200, SearchViberMessagesMetadataParam, SearchViberMessagesResponse200, SearchWorkflowsMetadataParam, SearchWorkflowsResponse200, SendEmailBodyParam, SendEmailResponse200, SendExtendedPreparedMessageBodyParam, SendExtendedPreparedMessageMetadataParam, SendExtendedPreparedMessageResponse200, SendHistoryEvents1BodyParam, SendHistoryEvents1Response200, SendHistoryEventsBodyParam, SendHistoryEventsResponse200, SendSmsBodyParam, SendSmsResponse200, SendViberBodyParam, SendViberResponse200, SubscribeContactBodyParam, SubscribeContactResponse200, UnmuteAppTokenBodyParam, UnmuteAppTokenMetadataParam, UnmuteAppTokenResponse200, UpdateBaseAppInboxMessageBodyParam, UpdateBaseAppInboxMessageMetadataParam, UpdateBaseAppInboxMessageResponse200, UpdateBaseMobPushMessageBodyParam, UpdateBaseMobPushMessageMetadataParam, UpdateBaseMobPushMessageResponse200, UpdateBaseSmsMessageBodyParam, UpdateBaseSmsMessageMetadataParam, UpdateBaseSmsMessageResponse200, UpdateBaseTelegramBotMessageBodyParam, UpdateBaseTelegramBotMessageMetadataParam, UpdateBaseTelegramBotMessageResponse200, UpdateBaseViberMessageBodyParam, UpdateBaseViberMessageMetadataParam, UpdateBaseViberMessageResponse200, UpdateContactBodyParam, UpdateContactMetadataParam, UpdateContactResponse200, UpdateMessage1BodyParam, UpdateMessage1MetadataParam, UpdateMessage1Response200, UpdateMessageBodyParam, UpdateMessageMetadataParam, UpdateMessageResponse200, UpdatePreprocessorFileBodyParam, UpdatePreprocessorFileMetadataParam, UpdatePreprocessorFileResponse200, UpdateTranslateSmsMessageBodyParam, UpdateTranslateSmsMessageMetadataParam, UpdateTranslateSmsMessageResponse200, UpdateTranslateViberMessageBodyParam, UpdateTranslateViberMessageMetadataParam, UpdateTranslateViberMessageResponse200, UpdateTranslatedAppInboxMessageBodyParam, UpdateTranslatedAppInboxMessageMetadataParam, UpdateTranslatedAppInboxMessageResponse200, UpdateTranslatedMobilePushMessageBodyParam, UpdateTranslatedMobilePushMessageMetadataParam, UpdateTranslatedMobilePushMessageResponse200, UpdateTranslatedTelegramBotMessageBodyParam, UpdateTranslatedTelegramBotMessageMetadataParam, UpdateTranslatedTelegramBotMessageResponse200, UploadPreprocessorFileBodyParam, UploadPreprocessorFileResponse200 } from './types';
