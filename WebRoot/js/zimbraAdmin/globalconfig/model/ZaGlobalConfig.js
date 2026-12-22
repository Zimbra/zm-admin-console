/*
 * ***** BEGIN LICENSE BLOCK *****
 * Zimbra Collaboration Suite Web Client
 * Copyright (C) 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2016 Synacor, Inc.
 *
 * The contents of this file are subject to the Common Public Attribution License Version 1.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at: https://www.zimbra.com/license
 * The License is based on the Mozilla Public License Version 1.1 but Sections 14 and 15
 * have been added to cover use of software over a computer network and provide for limited attribution
 * for the Original Developer. In addition, Exhibit A has been modified to be consistent with Exhibit B.
 *
 * Software distributed under the License is distributed on an "AS IS" basis,
 * WITHOUT WARRANTY OF ANY KIND, either express or implied.
 * See the License for the specific language governing rights and limitations under the License.
 * The Original Code is Zimbra Open Source Web Client.
 * The Initial Developer of the Original Code is Zimbra, Inc.  All rights to the Original Code were
 * transferred by Zimbra, Inc. to Synacor, Inc. on September 14, 2015.
 *
 * All portions of the code are Copyright (C) 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2016 Synacor, Inc. All Rights Reserved.
 * ***** END LICENSE BLOCK *****
 */

ZaGlobalConfig = function() {
	ZaItem.call(this,"ZaGlobalConfig");
	this.attrs = new Object();
	this.type = ZaItem.GLOBAL_CONFIG;
//	this.attrsInternal = new Object();	
	this.load();
}

ZaGlobalConfig.prototype = new ZaItem;
ZaGlobalConfig.prototype.constructor = ZaGlobalConfig;
ZaItem.loadMethods["ZaGlobalConfig"] = new Array();
ZaItem.modifyMethods["ZaGlobalConfig"] = new Array();
ZaItem.modifyMethodsExt["ZaGlobalConfig"] = new Array();

ZaGlobalConfig.MTA_RESTRICTIONS = [
	"reject_invalid_helo_hostname", "reject_non_fqdn_helo_hostname", "reject_non_fqdn_sender",
	"reject_unknown_client_hostname", "reject_unknown_reverse_client_hostname", "reject_unknown_sender_domain",
	"reject_unknown_helo_hostname"
];

//general
ZaGlobalConfig.A_zimbraLastLogonTimestampFrequency = "zimbraLastLogonTimestampFrequency";
ZaGlobalConfig.A_zimbraDefaultDomainName = "zimbraDefaultDomainName";
ZaGlobalConfig.A_zimbraCountAccountsEnabled = "zimbraCountAccountsEnabled";
ZaGlobalConfig.A_zimbraScheduledTaskNumThreads = "zimbraScheduledTaskNumThreads" ;
ZaGlobalConfig.A_zimbraMailPurgeSleepInterval = "zimbraMailPurgeSleepInterval" ;
		
// attachements
ZaGlobalConfig.A_zimbraAttachmentsBlocked = "zimbraAttachmentsBlocked";
ZaGlobalConfig.A_zimbraMtaBlockedExtensionWarnRecipient = "zimbraMtaBlockedExtensionWarnRecipient";
ZaGlobalConfig.A_zimbraMtaBlockedExtension = "zimbraMtaBlockedExtension";
ZaGlobalConfig.A_zimbraMtaCommonBlockedExtension = "zimbraMtaCommonBlockedExtension";

// MTA
ZaGlobalConfig.A_zimbraMtaSaslAuthEnable = "zimbraMtaSaslAuthEnable";
ZaGlobalConfig.A_zimbraMtaTlsAuthOnly = "zimbraMtaTlsAuthOnly";
ZaGlobalConfig.A_zimbraMtaSmtpDnsSupportLevel  = "zimbraMtaSmtpDnsSupportLevel";
ZaGlobalConfig.A_zimbraMtaMaxMessageSize = "zimbraMtaMaxMessageSize";
ZaGlobalConfig.A_zimbraMtaRelayHost = "zimbraMtaRelayHost";
ZaGlobalConfig.A_zimbraMtaFallbackRelayHost = "zimbraMtaFallbackRelayHost";
ZaGlobalConfig.A_zimbraMtaMyNetworks = "zimbraMtaMyNetworks";
//ZaGlobalConfig.A_zimbraMtaRelayHostInternal = "__zimbraMtaRelayHost";
//ZaGlobalConfig.A_zimbraMtaRelayPortInternal = "__zimbraMtaRelayPort";
ZaGlobalConfig.A_zimbraComponentAvailable = "zimbraComponentAvailable";
ZaGlobalConfig.A_zimbraSmtpSendAddOriginatingIP = "zimbraSmtpSendAddOriginatingIP";
ZaGlobalConfig.A_zimbraDNSCheckHostname = "zimbraDNSCheckHostname";
ZaGlobalConfig.A_zimbraBasicAuthRealm = "zimbraBasicAuthRealm";
ZaGlobalConfig.A_zimbraAdminConsoleDNSCheckEnabled = "zimbraAdminConsoleDNSCheckEnabled";
ZaGlobalConfig.A_zimbraAdminConsoleCatchAllAddressEnabled = "zimbraAdminConsoleCatchAllAddressEnabled";
ZaGlobalConfig.A_zimbraAdminConsoleSkinEnabled = "zimbraAdminConsoleSkinEnabled";
ZaGlobalConfig.A_zimbraAdminConsoleLDAPAuthEnabled = "zimbraAdminConsoleLDAPAuthEnabled" ;

ZaGlobalConfig.A_zimbraMilterBindPort = "zimbraMilterBindPort";
ZaGlobalConfig.A_zimbraMilterServerEnabled = "zimbraMilterServerEnabled";


ZaGlobalConfig.A_zimbraMtaRestriction = "zimbraMtaRestriction";

// --policy service checks
ZaGlobalConfig.A_zimbraMtaPolicyService = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_policy_service";
// --protocol checks
ZaGlobalConfig.A_zimbraMtaRejectInvalidHeloHostname = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_invalid_helo_hostname";
ZaGlobalConfig.A_zimbraMtaRejectNonFqdnHeloHostname = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_non_fqdn_helo_hostname";
ZaGlobalConfig.A_zimbraMtaRejectNonFqdnSender = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_non_fqdn_sender";
// -- dns checks
ZaGlobalConfig.A_zimbraMtaRejectUnknownClientHostname = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_unknown_client_hostname";
ZaGlobalConfig.A_zimbraMtaRejectUnknownReverseClientHostname = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_unknown_reverse_client_hostname";
ZaGlobalConfig.A_zimbraMtaRejectUnknownSenderDomain = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_unknown_sender_domain";
ZaGlobalConfig.A_zimbraMtaRejectUnknownHeloHostname = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_unknown_helo_hostname";
//rbl check
ZaGlobalConfig.A_zimbraMtaRejectRblClient = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_rbl_client";
ZaGlobalConfig.A_zimbraMtaRejectRHSblClient = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_rhsbl_client";
ZaGlobalConfig.A_zimbraMtaRejectRHSblReverseClient = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_rhsbl_reverse_client";
ZaGlobalConfig.A_zimbraMtaRejectRHSblSender = "_"+ZaGlobalConfig.A_zimbraMtaRestriction+"_reject_rhsbl_sender";

//Domain
ZaGlobalConfig.A_zimbraGalLdapFilterDef = "zimbraGalLdapFilterDef";
ZaGlobalConfig.A_zimbraGalMaxResults = "zimbraGalMaxResults";
ZaGlobalConfig.A_zimbraNotebookAccount = "zimbraNotebookAccount";
ZaGlobalConfig.A_zimbraFeatureExternalEmailWarningEnabled = "zimbraFeatureExternalEmailWarningEnabled";
ZaGlobalConfig.A_zimbraExternalEmailWarningMessage = "zimbraExternalEmailWarningMessage";

//Server
ZaGlobalConfig.A_zimbraLmtpNumThreads = "zimbraLmtpNumThreads";
ZaGlobalConfig.A_zimbraLmtpBindPort = "zimbraLmtpBindPort";
ZaGlobalConfig.A_zimbraPop3NumThreads = "zimbraPop3NumThreads";
ZaGlobalConfig.A_zimbraPop3BindPort = "zimbraPop3BindPort";
ZaGlobalConfig.A_zimbraRedologEnabled = "zimbraRedologEnabled";
ZaGlobalConfig.A_zimbraRedologLogPath = "zimbraRedologLogPath";
ZaGlobalConfig.A_zimbraRedologArchiveDir = "zimbraRedologArchiveDir";
ZaGlobalConfig.A_zimbraRedologBacklogDir = "zimbraRedologBacklogDir";
ZaGlobalConfig.A_zimbraRedologRolloverFileSizeKB = "zimbraRedologRolloverFileSizeKB";
ZaGlobalConfig.A_zimbraRedologFsyncIntervalMS = "zimbraRedologFsyncIntervalMS";
ZaGlobalConfig.A_zimbraFileUploadMaxSize = "zimbraFileUploadMaxSize"

// smtp
ZaGlobalConfig.A_zimbraSmtpHostname = "zimbraSmtpHostname";
ZaGlobalConfig.A_zimbraSmtpPort = "zimbraSmtpPort";
ZaGlobalConfig.A_zimbraSmtpTimeout = "zimbraSmtpTimeout";
// pop
ZaGlobalConfig.A_zimbraPop3BindPort="zimbraPop3BindPort";
ZaGlobalConfig.A_zimbraPop3ServerEnabled = "zimbraPop3ServerEnabled";
ZaGlobalConfig.A_zimbraPop3SSLBindPort = "zimbraPop3SSLBindPort";
ZaGlobalConfig.A_zimbraPop3SSLServerEnabled = "zimbraPop3SSLServerEnabled";
ZaGlobalConfig.A_zimbraPop3CleartextLoginEnabled = "zimbraPop3CleartextLoginEnabled";
// imap
ZaGlobalConfig.A_zimbraImapBindPort = "zimbraImapBindPort";
ZaGlobalConfig.A_zimbraImapServerEnabled = "zimbraImapServerEnabled";
ZaGlobalConfig.A_zimbraImapNumThreads = "zimbraImapNumThreads"
ZaGlobalConfig.A_zimbraImapSSLBindPort = "zimbraImapSSLBindPort";
ZaGlobalConfig.A_zimbraImapSSLServerEnabled = "zimbraImapSSLServerEnabled";
ZaGlobalConfig.A_zimbraImapCleartextLoginEnabled = "zimbraImapCleartextLoginEnabled";
// anti-spam
ZaGlobalConfig.A_zimbraSpamKillPercent = "zimbraSpamKillPercent";
ZaGlobalConfig.A_zimbraSpamTagPercent = "zimbraSpamTagPercent";
ZaGlobalConfig.A_zimbraSpamSubjectTag = "zimbraSpamSubjectTag";
ZaGlobalConfig.A_zimbraSpamAccount = "zimbraSpamIsSpamAccount";
ZaGlobalConfig.A_zimbraHamAccount = "zimbraSpamIsNotSpamAccount";
//wiki account
ZaGlobalConfig.A_zimbraWikiAccount = "zimbraNotebookAccount";
//Amavis account
ZaGlobalConfig.A_zimbraAmavisQAccount = "zimbraAmavisQuarantineAccount";
// anti-virus
ZaGlobalConfig.A_zimbraVirusWarnRecipient = "zimbraVirusWarnRecipient";
ZaGlobalConfig.A_zimbraVirusWarnAdmin = "zimbraVirusWarnAdmin";
ZaGlobalConfig.A_zimbraVirusDefinitionsUpdateFrequency = "zimbraVirusDefinitionsUpdateFrequency";
ZaGlobalConfig.A_zimbraVirusBlockEncryptedArchive = "zimbraVirusBlockEncryptedArchive";
//immutable attrs
ZaGlobalConfig.A_zimbraAccountClientAttr = "zimbraAccountClientAttr";
ZaGlobalConfig.A_zimbraServerInheritedAttr = "zimbraServerInheritedAttr";
ZaGlobalConfig.A_zimbraDomainInheritedAttr = "zimbraDomainInheritedAttr";
ZaGlobalConfig.A_zimbraCOSInheritedAttr = "zimbraCOSInheritedAttr";
ZaGlobalConfig.A_zimbraGalLdapAttrMap = "zimbraGalLdapAttrMap";
ZaGlobalConfig.A_zimbraGalLdapFilterDef = "zimbraGalLdapFilterDef";

//security
ZaGlobalConfig.A_zimbraMailMode = "zimbraMailMode"  ;

//mailproxy
ZaGlobalConfig.A_zimbraImapProxyBindPort="zimbraImapProxyBindPort";
ZaGlobalConfig.A_zimbraImapSSLProxyBindPort="zimbraImapSSLProxyBindPort";
ZaGlobalConfig.A_zimbraPop3ProxyBindPort="zimbraPop3ProxyBindPort";
ZaGlobalConfig.A_zimbraPop3SSLProxyBindPort="zimbraPop3SSLProxyBindPort";
ZaGlobalConfig.A_zimbraReverseProxyLookupTarget = "zimbraReverseProxyLookupTarget";

// mail validation
ZaGlobalConfig.A_zimbraMailAddressValidationRegex = "zimbraMailAddressValidationRegex";

// others
ZaGlobalConfig.A_zimbraInstalledSkin = "zimbraInstalledSkin";
ZaGlobalConfig.A_zimbraNewExtension = "_zimbraNewExtension";

ZaGlobalConfig.A_originalMonitorHost = "_originalMonitorHost";
ZaGlobalConfig.A_currentMonitorHost = "_currentMonitorHost";

//interop
ZaGlobalConfig.A_zimbraFreebusyExchangeAuthUsername = "zimbraFreebusyExchangeAuthUsername" ;
ZaGlobalConfig.A_zimbraFreebusyExchangeAuthPassword = "zimbraFreebusyExchangeAuthPassword" ;
ZaGlobalConfig.A_zimbraFreebusyExchangeAuthScheme  = "zimbraFreebusyExchangeAuthScheme" ;
ZaGlobalConfig.A_zimbraFreebusyExchangeServerType  = "zimbraFreebusyExchangeServerType" ;
ZaGlobalConfig.A_zimbraFreebusyExchangeURL ="zimbraFreebusyExchangeURL";
ZaGlobalConfig.A_zimbraFreebusyExchangeUserOrg = "zimbraFreebusyExchangeUserOrg"  ;

//spnego
ZaGlobalConfig.A_zimbraSpnegoAuthEnabled = "zimbraSpnegoAuthEnabled";
ZaGlobalConfig.A_zimbraSpnegoAuthRealm = "zimbraSpnegoAuthRealm";
ZaGlobalConfig.A_zimbraSpnegoAuthErrorURL = "zimbraSpnegoAuthErrorURL";

//sso
ZaGlobalConfig.A_zimbraWebClientLoginURL = "zimbraWebClientLoginURL";
ZaGlobalConfig.A_zimbraWebClientLogoutURL = "zimbraWebClientLogoutURL";
ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedUA = "zimbraWebClientLoginURLAllowedUA";
ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedUA = "zimbraWebClientLogoutURLAllowedUA";
ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedIP = "zimbraWebClientLoginURLAllowedIP";
ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedIP = "zimbraWebClientLogoutURLAllowedIP";
ZaGlobalConfig.A_zimbraForceClearCookies = "zimbraForceClearCookies";
ZaGlobalConfig.A_zimbraSamlTestTimestamp = "zimbraSamlTestTimestamp";
ZaGlobalConfig.A_zimbraSamlTestErrorMessage = "zimbraSamlTestErrorMessage";
ZaGlobalConfig.A_zimbraMyoneloginSamlSigningCert = "zimbraMyoneloginSamlSigningCert";
ZaGlobalConfig.A_zimbraSamlSpEntityId = "zimbraSamlSpEntityId";
ZaGlobalConfig.A_zimbraSamlACSURL = "zimbraSamlACSURL";
ZaGlobalConfig.A_zimbraSamlSSOURL = "zimbraSamlSSOURL";
ZaGlobalConfig.A_zimbraSamlSLOURL = "zimbraSamlSLOURL";
ZaGlobalConfig.A_zimbraSamlNameIdFormat = "zimbraSamlNameIdFormat";
ZaGlobalConfig.A_zimbraSamlDateFormat = "zimbraSamlDateFormat";
ZaGlobalConfig.A_zimbraSamlLogoutLandingURL = "zimbraSamlLogoutLandingURL";
ZaGlobalConfig.A_zimbraSamlDocumentEncoding = "zimbraSamlDocumentEncoding";
ZaGlobalConfig.A_zimbraSamlErrorURL = "zimbraSamlErrorURL";
ZaGlobalConfig.A_zimbraSamlInactiveAccountURL = "zimbraSamlInactiveAccountURL";
ZaGlobalConfig.A_zimbraSamlWebclientDisabledAccountUrl = "zimbraSamlWebclientDisabledAccountUrl";
ZaGlobalConfig.A_zimbraSamlSpSigningKey = "zimbraSamlSpSigningKey";
ZaGlobalConfig.A_zimbraSamlSpSigningCertificate = "zimbraSamlSpSigningCertificate";
ZaGlobalConfig.A_zimbraSamlSpSigningAlgorithm = "zimbraSamlSpSigningAlgorithm";

// sso on mobile app
ZaGlobalConfig.A_zimbraMockIssuerOrDiscoveryURL = "zimbraMockIssuerOrDiscoveryURL";
ZaGlobalConfig.A_zimbraMockClientID = "zimbraMockClientID";
ZaGlobalConfig.A_zimbraMockScopes = "zimbraMockScopes";
ZaGlobalConfig.A_zimbraMockAccountMatchingClaim = "zimbraMockAccountMatchingClaim";
ZaGlobalConfig.A_zimbraMockMinAppVersion = "zimbraMockMinAppVersion";
ZaGlobalConfig.A2_mobileAppAuthConnectionCheckResult = "mobileAppAuthConnectionCheckResult";

// csrf check
ZaGlobalConfig.A_zimbraCsrfRefererCheckEnabled = "zimbraCsrfRefererCheckEnabled";
ZaGlobalConfig.A_zimbraCsrfAllowedRefererHosts = "zimbraCsrfAllowedRefererHosts";

// Auto provision
ZaGlobalConfig.A_zimbraAutoProvBatchSize = "zimbraAutoProvBatchSize";
ZaGlobalConfig.A_zimbraAutoProvPollingInterval = "zimbraAutoProvPollingInterval";

// web client authentication
ZaGlobalConfig.A_zimbraMailSSLClientCertMode = "zimbraMailSSLClientCertMode";
ZaGlobalConfig.A_zimbraMailSSLClientCertPort = "zimbraMailSSLClientCertPort";
ZaGlobalConfig.A_zimbraMailSSLClientCertPrincipalMap = "zimbraMailSSLClientCertPrincipalMap";
ZaGlobalConfig.A_zimbraReverseProxyClientCertMode = "zimbraReverseProxyClientCertMode";
ZaGlobalConfig.A_zimbraMailSSLProxyClientCertPort = "zimbraMailSSLProxyClientCertPort";
ZaGlobalConfig.A_zimbraReverseProxyMailMode = "zimbraReverseProxyMailMode";
ZaGlobalConfig.A_zimbraReverseProxyAdminIPAddress = "zimbraReverseProxyAdminIPAddress";
ZaGlobalConfig.A_zimbraReverseProxyClientCertCA = "zimbraReverseProxyClientCertCA";
ZaGlobalConfig.A_zimbraAutoProvNotificationSubject = "zimbraAutoProvNotificationSubject";
ZaGlobalConfig.A_zimbraAutoProvNotificationBody = "zimbraAutoProvNotificationBody";

//Skin Properties
ZaGlobalConfig.A_zimbraSkinForegroundColor = "zimbraSkinForegroundColor" ;
ZaGlobalConfig.A_zimbraSkinBackgroundColor = "zimbraSkinBackgroundColor" ;
ZaGlobalConfig.A_zimbraSkinSecondaryColor = "zimbraSkinSecondaryColor" ;
ZaGlobalConfig.A_zimbraSkinSelectionColor  = "zimbraSkinSelectionColor" ;
ZaGlobalConfig.A_zimbraSkinLogoURL ="zimbraSkinLogoURL" ;
ZaGlobalConfig.A_zimbraSkinLogoLoginBanner = "zimbraSkinLogoLoginBanner" ;
ZaGlobalConfig.A_zimbraSkinLogoAppBanner = "zimbraSkinLogoAppBanner" ;
ZaGlobalConfig.A2_blocked_extension_selection = "blocked_extension_selection";
ZaGlobalConfig.A2_common_extension_selection = "common_extension_selection";
ZaGlobalConfig.A2_retentionPoliciesKeep = "retentionPolicyKeep";
ZaGlobalConfig.A2_retentionPoliciesPurge = "retentionPolicyPurge";
ZaGlobalConfig.A2_retentionPoliciesKeep_Selection = "retentionPoliciesKeep_Selection";
ZaGlobalConfig.A2_retentionPoliciesPurge_Selection = "retentionPoliciesPurge_Selection";
ZaGlobalConfig.A2_registeredDevice = "registeredDevice";
ZaGlobalConfig.A2_registeredDevice_Selection = "registeredDevice_Selection";

// help URL
ZaGlobalConfig.A_zimbraHelpAdminURL = "zimbraHelpAdminURL";
ZaGlobalConfig.A_zimbraHelpDelegatedURL = "zimbraHelpDelegatedURL";

//Ephemeral Backend
ZaGlobalConfig.A_zimbraEphemeralBackendURL = "zimbraEphemeralBackendURL";

// Native mobile app
ZaGlobalConfig.A_zimbraMobilePushNotificationEnabled = "zimbraMobilePushNotificationEnabled";
ZaGlobalConfig.A_zimbraPushNotificationPayloadMode = "zimbraPushNotificationPayloadMode";
ZaGlobalConfig.A_zimbraPushNotificationDisclosureLevel = "zimbraPushNotificationDisclosureLevel";
ZaGlobalConfig.A_zimbraOAuthPersistentSessionEnabled = "zimbraOAuthPersistentSessionEnabled";
ZaGlobalConfig.A_zimbraOAuthAccessTokenLifetime = "zimbraOAuthAccessTokenLifetime";
ZaGlobalConfig.A_zimbraOAuthRefreshTokenLifetime = "zimbraOAuthRefreshTokenLifetime";

ZaGlobalConfig.__configInstance = null;
ZaGlobalConfig.isDirty = true;

ZaGlobalConfig.CHECK_EXCHANGE_AUTH_CONFIG_RIGHT = "checkExchangeAuthConfig"
ZaGlobalConfig.getInstance = function(refresh) {
	if(refresh || ZaGlobalConfig.isDirty || !ZaGlobalConfig.__configInstance) {
		ZaGlobalConfig.__configInstance = new ZaGlobalConfig();
		ZaGlobalConfig.isDirty = false;
	}
	return ZaGlobalConfig.__configInstance;
}

ZaGlobalConfig.loadMethod = 
function(by, val) {
	var soapDoc = AjxSoapDoc.create("GetAllConfigRequest", ZaZimbraAdmin.URN, null);
	if(!this.getAttrs.all && !AjxUtil.isEmpty(this.attrsToGet)) {
		soapDoc.setMethodAttribute("attrs", this.attrsToGet.join(","));
	}	
	//var command = new ZmCsfeCommand();
	var params = new Object();
	params.soapDoc = soapDoc;
	params.noAuthToken = true;	
	var reqMgrParams = {
		controller : ZaApp.getInstance().getCurrentController(),
		busyMsg : ZaMsg.BUSY_GET_ALL_CONFIG
	}
	var resp = ZaRequestMgr.invoke(params, reqMgrParams).Body.GetAllConfigResponse;
	this.initFromJS(resp);	
}
ZaItem.loadMethods["ZaGlobalConfig"].push(ZaGlobalConfig.loadMethod);

ZaGlobalConfig.prototype.initFromJS = function(obj) {
	ZaItem.prototype.initFromJS.call(this, obj);
	
	if(AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraMtaBlockedExtension])) {
		this.attrs[ZaGlobalConfig.A_zimbraMtaBlockedExtension] = [this.attrs[ZaGlobalConfig.A_zimbraMtaBlockedExtension]];
	}
	
	if(AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraMtaCommonBlockedExtension])) {
		this.attrs[ZaGlobalConfig.A_zimbraMtaCommonBlockedExtension] = [this.attrs[ZaGlobalConfig.A_zimbraMtaCommonBlockedExtension]];
	}
	
	if(AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraSmtpHostname])) {
		this.attrs[ZaGlobalConfig.A_zimbraSmtpHostname] = [this.attrs[ZaGlobalConfig.A_zimbraSmtpHostname]];
	}

	if (AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraMtaMyNetworks])) {
		this.attrs[ZaGlobalConfig.A_zimbraMtaMyNetworks] = [this.attrs[ZaGlobalConfig.A_zimbraMtaMyNetworks]];
	}

        if(AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraMailAddressValidationRegex])) {
                this.attrs[ZaGlobalConfig.A_zimbraMailAddressValidationRegex] = [this.attrs[ZaGlobalConfig.A_zimbraMailAddressValidationRegex]];
        }	
    if(AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraReverseProxyAdminIPAddress])) {
		this.attrs[ZaGlobalConfig.A_zimbraReverseProxyAdminIPAddress] = [this.attrs[ZaGlobalConfig.A_zimbraReverseProxyAdminIPAddress]];
	}

	if(AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedUA])) {
		this.attrs[ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedUA] = [this.attrs[ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedUA]];
	}

    if(AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedUA])) {
		this.attrs[ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedUA] = [this.attrs[ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedUA]];
	}

    if(AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedIP])) {
        this.attrs[ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedIP] = [this.attrs[ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedIP]];
    }

    if(AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedIP])) {
        this.attrs[ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedIP] = [this.attrs[ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedIP]];
    }

	if (AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraSamlSSOURL])) {
		this.attrs[ZaGlobalConfig.A_zimbraSamlSSOURL] = [this.attrs[ZaGlobalConfig.A_zimbraSamlSSOURL]];
	}

	if (AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraSamlSLOURL])) {
		this.attrs[ZaGlobalConfig.A_zimbraSamlSLOURL] = [this.attrs[ZaGlobalConfig.A_zimbraSamlSLOURL]];
	}

	if (AjxUtil.isString(this.attrs[ZaGlobalConfig.A_zimbraCsrfAllowedRefererHosts])) {
		this.attrs[ZaGlobalConfig.A_zimbraCsrfAllowedRefererHosts] = [this.attrs[ZaGlobalConfig.A_zimbraCsrfAllowedRefererHosts]];
	}

	// convert available components to hidden fields for xform binding
	var components = this.attrs[ZaGlobalConfig.A_zimbraComponentAvailable];
	if (components) {
		if (AjxUtil.isString(components)) {
			components = [ components ];
		}
		for (var i = 0; i < components.length; i++) {
			var component = components[i];
			this.attrs["_"+ZaGlobalConfig.A_zimbraComponentAvailable+"_"+component] = true;
		}
	}

    // init reject_rbl_client - List of Client RBLs
    this.attrs[ZaGlobalConfig.A_zimbraMtaRejectRblClient] = [];
    // init reject_rhsbl_client - List of Client RHSBLs
    this.attrs[ZaGlobalConfig.A_zimbraMtaRejectRHSblClient] = [];
    // init reject_rhsbl_reverse_client - List of Reverse Client RHSBLs
    this.attrs[ZaGlobalConfig.A_zimbraMtaRejectRHSblReverseClient] = [];
    // init reject_rhsbl_sender - List of Sender RHSBLs
    this.attrs[ZaGlobalConfig.A_zimbraMtaRejectRHSblSender] = [];

    this.attrs[ZaGlobalConfig.A_zimbraMtaPolicyService] = [];

    // convert restrictions to hidden fields for xform binding
    var restrictions = this.attrs[ZaGlobalConfig.A_zimbraMtaRestriction];

    if (restrictions) {
        if (AjxUtil.isString(restrictions)) {
            restrictions = [ restrictions ];
        }

        for (var i = 0; i < restrictions.length; i++) {
            if (restrictions[i].indexOf("reject_rbl_client") > -1) {
                var restriction = restrictions[i];
                var chunks = restriction.split(" ");
                if(chunks && chunks.length>0) {
                    this.attrs[ZaGlobalConfig.A_zimbraMtaRejectRblClient].push(chunks[1]);
                }
            } else if (restrictions[i].indexOf("reject_rhsbl_client") > -1) {
                var restriction = restrictions[i];
                var chunks = restriction.split(" ");
                if(chunks && chunks.length>0) {
                    this.attrs[ZaGlobalConfig.A_zimbraMtaRejectRHSblClient].push(chunks[1]);
                }
            } else if (restrictions[i].indexOf("reject_rhsbl_reverse_client") > -1) {
                var restriction = restrictions[i];
                var chunks = restriction.split(" ");
                if(chunks && chunks.length>0) {
                    this.attrs[ZaGlobalConfig.A_zimbraMtaRejectRHSblReverseClient].push(chunks[1]);
                }
            } else if (restrictions[i].indexOf("reject_rhsbl_sender") > -1) {
                var restriction = restrictions[i];
                var chunks = restriction.split(" ");
                if(chunks && chunks.length>0) {
                    this.attrs[ZaGlobalConfig.A_zimbraMtaRejectRHSblSender].push(chunks[1]);
                }
            } else if (restrictions[i].indexOf("check_policy_service") > -1){
                var restriction = restrictions[i];
                var chunks = restriction.split(" ");
                if(chunks && chunks.length>0) {
                    this.attrs[ZaGlobalConfig.A_zimbraMtaPolicyService].push(chunks[1]);
                }
            } else {
                var restriction = restrictions[i];
                this.attrs["_" + ZaGlobalConfig.A_zimbraMtaRestriction + "_" + restriction] = true;
            }
        }
    }

    if(this.attrs[ZaGlobalConfig.A_zimbraInstalledSkin] != null && !(this.attrs[ZaGlobalConfig.A_zimbraInstalledSkin] instanceof Array)) {
        this.attrs[ZaGlobalConfig.A_zimbraInstalledSkin] = [this.attrs[ZaGlobalConfig.A_zimbraInstalledSkin]];
    }

    if(this.attrs[ZaDomain.A_zimbraFreebusyExchangeAuthPassword] &&
        (this.attrs[ZaDomain.A_zimbraFreebusyExchangeAuthPassword] == "VALUE-BLOCKED")) {
        /* Value was replaced in SOAP response - treat as empty string so that it is clear it needs to be typed again
         * before using "Check the settings" */
        this.attrs[ZaDomain.A_zimbraFreebusyExchangeAuthPassword] = "";
    }
}

//ZaGlobalConfig.prototype.modify = 
ZaGlobalConfig.modifyMethod = function (tmods, tmpObj) {
        var soapDoc = AjxSoapDoc.create("BatchRequest", "urn:zimbra");
        soapDoc.setMethodAttribute("onerror", "stop");

        // S/MIME
        var mods = tmods;
        if(ZaItem.modifyMethodsExt["ZaGlobalConfig"]) {
                var methods = ZaItem.modifyMethodsExt["ZaGlobalConfig"];
                var cnt = methods.length;
                for(var i = 0; i < cnt; i++) {
                        if(typeof(methods[i]) == "function")
                               methods[i].call(this, mods, tmpObj, soapDoc);
                }

        }

        var modifyConfDoc = soapDoc.set("ModifyConfigRequest", null, null, ZaZimbraAdmin.URN);
        for (var aname in mods) {
                //multy value attribute
                if(mods[aname] instanceof Array) {
                        var cnt = mods[aname].length;
                        if(cnt > 0) {
                                var nonemptyElements = false;
                                for(var ix=0; ix <cnt; ix++) {
                                        var attr = null;
                                        if (mods[aname][ix] instanceof String || AjxUtil.isString(mods[aname][ix])) {
                                                if (AjxUtil.isEmpty(mods[aname][ix])) {
                                                        continue;
                                                } else {
                                                        nonemptyElements = true;
                                                }
                                                attr = soapDoc.set("a", mods[aname][ix].toString(), modifyConfDoc);
                                        } else if (mods[aname][ix] instanceof Object) {
                                                attr = soapDoc.set("a", mods[aname][ix].toString(), modifyConfDoc);
                                                nonemptyElements = true;
                                        } else {
                                                attr = soapDoc.set("a", mods[aname][ix], modifyConfDoc);
                                                nonemptyElements = true;
                                        }
                                        if (attr) {
                                                attr.setAttribute("n", aname);
                                        }
                                }
                                if (!nonemptyElements) {
                                        var attr = soapDoc.set("a", "", modifyConfDoc);
                                        attr.setAttribute("n", aname);
                                }
                        } 
                        else {
                                var attr = soapDoc.set("a", "", modifyConfDoc);
                                attr.setAttribute("n", aname);
                        }
                } else {
                        //bug fix 10354: ingnore the changed ZaLicense Properties
                        if ((typeof ZaLicense == "function") && (ZaSettings.LICENSE_ENABLED)){
                                if (ZaUtil.findValueInObjArrByPropertyName (ZaLicense.myXModel.items, aname, "id") > -1 ){
                                        continue ;
                                }
                        }
                        var attr = soapDoc.set("a", mods[aname], modifyConfDoc);
                        attr.setAttribute("n", aname);
                }
        }

	var command = new ZmCsfeCommand();
	var params = new Object();
	params.soapDoc = soapDoc;
	params.noAuthToken = true;	
	var respObj = command.invoke(params);
	if (respObj.Body && respObj.Body.BatchResponse && respObj.Body.BatchResponse.Fault) {
		var fault = respObj.Body.BatchResponse.Fault;
		if (fault instanceof Array) {
			fault = fault[0];
		}

		if (fault) {
			// JS response with fault
			var ex = ZmCsfeCommand.faultToEx(fault);
			ZaApp.getInstance().getCurrentController()._handleException(ex, "ZaGlobalConfig.modifyConfig", null, false);
		}
	}
	ZaGlobalConfig.isDirty = true;
}
ZaItem.modifyMethods["ZaGlobalConfig"].push(ZaGlobalConfig.modifyMethod);

// REVISIT: Move to a common location if needed by others
LifetimeNumber_XFormItem = function() {}
XModelItemFactory.createItemType("_LIFETIME_NUMBER_", "lifetime_number", LifetimeNumber_XFormItem, Number_XModelItem);
LifetimeNumber_XFormItem.prototype.validateType = function(value) {
	// strip off lifetime char (e.g. 's', 'h', 'd', ...)
	var number = value.substring(0, value.length - 1);
	this.validateNumber(number);
	return value;
}

ZaGlobalConfig.myXModel = {
    items: [
        // ...other...
        {
            id: ZaGlobalConfig.A_zimbraGalMaxResults,
            ref: "attrs/" + ZaGlobalConfig.A_zimbraGalMaxResults,
            type: _NUMBER_,
            minInclusive: 0,
            maxInclusive: 2147483647,
            defaultValue: 100
        },
        { id: ZaGlobalConfig.A_zimbraCountAccountsEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraCountAccountsEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraDefaultDomainName, ref: "attrs/" + ZaGlobalConfig.A_zimbraDefaultDomainName, type: _STRING_, maxLength: 256 },
        { id: ZaGlobalConfig.A_zimbraScheduledTaskNumThreads, ref: "attrs/" + ZaGlobalConfig.A_zimbraScheduledTaskNumThreads, type: _NUMBER_, minInclusive: 1 },
        { id: ZaGlobalConfig.A_zimbraMailPurgeSleepInterval, type: _MINTERVAL_, ref: "attrs/" + ZaGlobalConfig.A_zimbraMailPurgeSleepInterval },

        { id: ZaGlobalConfig.A_currentMonitorHost, ref: "attrs/" + ZaGlobalConfig.A_currentMonitorHost, type: _STRING_ },
        // attachments
        { id: ZaGlobalConfig.A_zimbraAttachmentsBlocked, ref: "attrs/" + ZaGlobalConfig.A_zimbraAttachmentsBlocked, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraMtaBlockedExtensionWarnRecipient, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaBlockedExtensionWarnRecipient, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraMtaBlockedExtension, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaBlockedExtension, type: _LIST_, dataType: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraMtaCommonBlockedExtension, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaCommonBlockedExtension, type: _LIST_, dataType: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraFeatureExternalEmailWarningEnabled, type: _ENUM_, ref: "attrs/" + ZaGlobalConfig.A_zimbraFeatureExternalEmailWarningEnabled, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraExternalEmailWarningMessage, type: _STRING_, ref: "attrs/" + ZaGlobalConfig.A_zimbraExternalEmailWarningMessage, maxLength: 255 },

        // MTA
        { id: ZaGlobalConfig.A_zimbraMtaSaslAuthEnable, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaSaslAuthEnable, type: _ENUM_, choices: ["yes", "no"] },
        { id: ZaGlobalConfig.A_zimbraMtaTlsAuthOnly, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaTlsAuthOnly, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraMailAddressValidationRegex, ref: "attrs/" + ZaGlobalConfig.A_zimbraMailAddressValidationRegex, type: _LIST_, listItem: { type: _STRING_, maxLength: 512 } },
        { id: ZaGlobalConfig.A_zimbraSmtpHostname, ref: "attrs/" + ZaGlobalConfig.A_zimbraSmtpHostname, type: _LIST_, listItem: { type: _HOSTNAME_OR_IP_, maxLength: 256 } },
        { id: ZaGlobalConfig.A_zimbraSmtpPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraSmtpPort, type: _PORT_ },
        { id: ZaGlobalConfig.A_zimbraMtaMaxMessageSize, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaMaxMessageSize, type: _FILE_SIZE_, units: AjxUtil.SIZE_KILOBYTES, required: true },
        { id: ZaGlobalConfig.A_zimbraFileUploadMaxSize, ref: "attrs/" + ZaGlobalConfig.A_zimbraFileUploadMaxSize, type: _FILE_SIZE_, units: AjxUtil.SIZE_KILOBYTES },
        { id: ZaGlobalConfig.A_zimbraMtaMyNetworks, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaMyNetworks, type: _LIST_, listItem: { type: _STRING_ }, maxLength: 10240 },
        { id: ZaGlobalConfig.A_zimbraMtaRelayHost, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRelayHost, type: _HOSTNAME_OR_IP_, maxLength: 256 },
        { id: ZaGlobalConfig.A_zimbraMtaFallbackRelayHost, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaFallbackRelayHost, type: _HOSTNAME_OR_IP_, maxLength: 256 },
        { id: ZaGlobalConfig.A_zimbraSmtpSendAddOriginatingIP, ref: "attrs/" + ZaGlobalConfig.A_zimbraSmtpSendAddOriginatingIP, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },

        { id: ZaGlobalConfig.A_zimbraMtaSmtpDnsSupportLevel, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaSmtpDnsSupportLevel, type: _ENUM_, choices: ZaSettings.smtpDnsSupportLevel },
        { id: ZaGlobalConfig.A_zimbraMilterServerEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraMilterServerEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraMilterBindPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraMilterBindPort, type: _PORT_ },

        // -- protocol checks
        { id: ZaGlobalConfig.A_zimbraMtaRejectInvalidHeloHostname, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectInvalidHeloHostname, type: _ENUM_, choices: [false, true] },
        { id: ZaGlobalConfig.A_zimbraMtaRejectNonFqdnHeloHostname, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectNonFqdnHeloHostname, type: _ENUM_, choices: [false, true] },
        { id: ZaGlobalConfig.A_zimbraMtaRejectNonFqdnSender, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectNonFqdnSender, type: _ENUM_, choices: [false, true] },
        // -- dns checks
        { id: ZaGlobalConfig.A_zimbraMtaRejectUnknownClientHostname, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectUnknownClientHostname, type: _ENUM_, choices: [false, true] },
        { id: ZaGlobalConfig.A_zimbraMtaRejectUnknownReverseClientHostname, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectUnknownReverseClientHostname, type: _ENUM_, choices: [false, true] },
        { id: ZaGlobalConfig.A_zimbraMtaRejectUnknownSenderDomain, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectUnknownSenderDomain, type: _ENUM_, choices: [false, true] },
        { id: ZaGlobalConfig.A_zimbraMtaRejectUnknownHeloHostname, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectUnknownHeloHostname, type: _ENUM_, choices: [false, true] },
        { id: ZaGlobalConfig.A_zimbraDNSCheckHostname, type: _STRING_, ref: "attrs/" + ZaGlobalConfig.A_zimbraDNSCheckHostname, maxLength: 255 },
        { id: ZaGlobalConfig.A_zimbraBasicAuthRealm, type: _STRING_, ref: "attrs/" + ZaGlobalConfig.A_zimbraBasicAuthRealm, maxLength: 255 },
        { id: ZaGlobalConfig.A_zimbraAdminConsoleDNSCheckEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES, ref: "attrs/" + ZaGlobalConfig.A_zimbraAdminConsoleDNSCheckEnabled },

        { id: ZaGlobalConfig.A_zimbraAdminConsoleCatchAllAddressEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES, ref: "attrs/" + ZaGlobalConfig.A_zimbraAdminConsoleCatchAllAddressEnabled },
        { id: ZaGlobalConfig.A_zimbraAdminConsoleSkinEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES, ref: "attrs/" + ZaGlobalConfig.A_zimbraAdminConsoleSkinEnabled },
        { id: ZaGlobalConfig.A_zimbraAdminConsoleLDAPAuthEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES, ref: "attrs/" + ZaGlobalConfig.A_zimbraAdminConsoleLDAPAuthEnabled },
        //check policy service
        { id: ZaGlobalConfig.A_zimbraMtaPolicyService, ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaPolicyService, type: _LIST_, listItem: { type: _STRING_ } },

        // reject_rbl_client - List of Client RBLs
        {
            id: ZaGlobalConfig.A_zimbraMtaRejectRblClient,
            ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectRblClient,
            type: _LIST_,
            listItem: {
                type: _STRING_
            }
        },
        // reject_rhsbl_client - List of Client RHSBLs
        {
            id: ZaGlobalConfig.A_zimbraMtaRejectRHSblClient,
            ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectRHSblClient,
            type: _LIST_,
            listItem: {
                type: _STRING_
            }
        },
        // reject_rhsbl_reverse_client - List of Reverse Client RHSBLs
        {
            id: ZaGlobalConfig.A_zimbraMtaRejectRHSblReverseClient,
            ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectRHSblReverseClient,
            type: _LIST_,
            listItem: {
                type: _STRING_
            }
        },
        // reject_rhsbl_sender - List of Sender RHSBLs
        {
            id: ZaGlobalConfig.A_zimbraMtaRejectRHSblSender,
            ref: "attrs/" + ZaGlobalConfig.A_zimbraMtaRejectRHSblSender,
            type: _LIST_,
            listItem: {
                type: _STRING_
            }
        },

        // smtp
        { id: ZaGlobalConfig.A_zimbraSmtpTimeout, ref: "attrs/" + ZaGlobalConfig.A_zimbraSmtpTimeout, type: _NUMBER_, minInclusive: 0 },
        // pop
        { id: ZaGlobalConfig.A_zimbraPop3ServerEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraPop3ServerEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraPop3SSLServerEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraPop3SSLServerEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraPop3CleartextLoginEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraPop3CleartextLoginEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraPop3BindPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraPop3BindPort, type: _PORT_ },
        { id: ZaGlobalConfig.A_zimbraPop3SSLBindPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraPop3SSLBindPort, type: _PORT_ },
        // imap
        { id: ZaGlobalConfig.A_zimbraImapServerEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraImapServerEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraImapSSLServerEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraImapSSLServerEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraImapCleartextLoginEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraImapCleartextLoginEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraImapNumThreads, ref: "attrs/" + ZaGlobalConfig.A_zimbraImapNumThreads, type: _INT_, minInclusive: 0, maxInclusive: 2147483647 },
        { id: ZaGlobalConfig.A_zimbraImapBindPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraImapBindPort, type: _PORT_ },
        { id: ZaGlobalConfig.A_zimbraImapSSLBindPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraImapSSLBindPort, type: _PORT_ },
        // anti-spam
        { id: ZaGlobalConfig.A_zimbraSpamCheckEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraSpamCheckEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraSpamKillPercent, ref: "attrs/" + ZaGlobalConfig.A_zimbraSpamKillPercent, type: _PERCENT_, fractionDigits: 0 },
        { id: ZaGlobalConfig.A_zimbraSpamTagPercent, ref: "attrs/" + ZaGlobalConfig.A_zimbraSpamTagPercent, type: _PERCENT_, fractionDigits: 0 },
        { id: ZaGlobalConfig.A_zimbraSpamSubjectTag, ref: "attrs/" + ZaGlobalConfig.A_zimbraSpamSubjectTag, type: _STRING_, whiteSpace: 'collapse', maxLength: 32 },
        // anti-virus
        { id: ZaGlobalConfig.A_zimbraVirusCheckEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraVirusCheckEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraVirusDefinitionsUpdateFrequency, ref: "attrs/" + ZaGlobalConfig.A_zimbraVirusDefinitionsUpdateFrequency, type: _STRING_, whiteSpace: 'collapse' },
        { id: ZaGlobalConfig.A_zimbraVirusBlockEncryptedArchive, ref: "attrs/" + ZaGlobalConfig.A_zimbraVirusBlockEncryptedArchive, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraVirusWarnAdmin, ref: "attrs/" + ZaGlobalConfig.A_zimbraVirusWarnAdmin, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraVirusWarnRecipient, ref: "attrs/" + ZaGlobalConfig.A_zimbraVirusWarnRecipient, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        //proxy
        { id: ZaGlobalConfig.A_zimbraImapProxyBindPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraImapProxyBindPort, type: _PORT_ },
        { id: ZaGlobalConfig.A_zimbraImapSSLProxyBindPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraImapSSLProxyBindPort, type: _PORT_ },
        { id: ZaGlobalConfig.A_zimbraPop3ProxyBindPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraPop3ProxyBindPort, type: _PORT_ },
        { id: ZaGlobalConfig.A_zimbraPop3SSLProxyBindPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraPop3SSLProxyBindPort, type: _PORT_ },
        { id: ZaGlobalConfig.A_zimbraLmtpBindPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraLmtpBindPort, type: _PORT_ },
        { id: ZaGlobalConfig.A_zimbraPop3NumThreads, ref: "attrs/" + ZaGlobalConfig.A_zimbraPop3NumThreads, type: _INT_, minInclusive: 0, maxInclusive: 2147483647 },
        { id: ZaGlobalConfig.A_zimbraInstalledSkin, ref: "attrs/" + ZaGlobalConfig.A_zimbraInstalledSkin, type: _LIST_, listItem: { type: _STRING_ } },
        //spnego
        { id: ZaGlobalConfig.A_zimbraSpnegoAuthEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraSpnegoAuthEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraSpnegoAuthRealm, ref: "attrs/" + ZaGlobalConfig.A_zimbraSpnegoAuthRealm, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraSpnegoAuthErrorURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraSpnegoAuthErrorURL, type: _STRING_ },
        //web client
        { id: ZaGlobalConfig.A_zimbraWebClientLoginURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraWebClientLoginURL, type: _STRING_, maxLength: 255 },
        { id: ZaGlobalConfig.A_zimbraWebClientLogoutURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraWebClientLogoutURL, type: _STRING_, maxLength: 255 },
        { id: ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedUA, ref: "attrs/" + ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedUA, type: _LIST_, listItem: { type: _STRING_ } },
        { id: ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedUA, ref: "attrs/" + ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedUA, type: _LIST_, listItem: { type: _STRING_ } },
        { id: ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedIP, ref: "attrs/" + ZaGlobalConfig.A_zimbraWebClientLoginURLAllowedIP, type: _LIST_, listItem: { type: _STRING_ } },
        { id: ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedIP, ref: "attrs/" + ZaGlobalConfig.A_zimbraWebClientLogoutURLAllowedIP, type: _LIST_, listItem: { type: _STRING_ } },
        // Clear Cookies
        {
            id: ZaGlobalConfig.A_zimbraForceClearCookies,
            ref: "attrs/" + ZaGlobalConfig.A_zimbraForceClearCookies,
            type: _ENUM_,
            choices: ZaModel.BOOLEAN_CHOICES
        },
		// sso
		{ id: ZaGlobalConfig.A_zimbraSamlTestTimestamp, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlTestTimestamp, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlTestErrorMessage, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlTestErrorMessage, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraMyoneloginSamlSigningCert, ref: "attrs/" + ZaGlobalConfig.A_zimbraMyoneloginSamlSigningCert, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlSpEntityId, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlSpEntityId, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlACSURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlACSURL, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlSSOURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlSSOURL, type: _LIST_, listItem: { type: _STRING_ } },
		{ id: ZaGlobalConfig.A_zimbraSamlSLOURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlSLOURL, type: _LIST_, listItem: { type: _STRING_ } },
		{ id: ZaGlobalConfig.A_zimbraSamlNameIdFormat, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlNameIdFormat, type: _ENUM_, choices: ZaSettings.samlNameIdFormatChoices },
		{ id: ZaGlobalConfig.A_zimbraSamlDateFormat, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlDateFormat, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlLogoutLandingURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlLogoutLandingURL, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlDocumentEncoding, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlDocumentEncoding, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlErrorURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlErrorURL, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlInactiveAccountURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlInactiveAccountURL, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlWebclientDisabledAccountUrl, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlWebclientDisabledAccountUrl, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlSpSigningKey, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlSpSigningKey, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlSpSigningCertificate, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlSpSigningCertificate, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraSamlSpSigningAlgorithm, ref: "attrs/" + ZaGlobalConfig.A_zimbraSamlSpSigningAlgorithm, type: _ENUM_, choices: ZaSettings.samlSigningAlgorithmChoices },

		// sso on mobile app
		{ id: ZaGlobalConfig.A_zimbraMockIssuerOrDiscoveryURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraMockIssuerOrDiscoveryURL, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraMockClientID, ref: "attrs/" + ZaGlobalConfig.A_zimbraMockClientID, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraMockScopes, ref: "attrs/" + ZaGlobalConfig.A_zimbraMockScopes, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraMockAccountMatchingClaim, ref: "attrs/" + ZaGlobalConfig.A_zimbraMockAccountMatchingClaim, type: _STRING_ },
		{ id: ZaGlobalConfig.A_zimbraMockMinAppVersion, ref: "attrs/" + ZaGlobalConfig.A_zimbraMockMinAppVersion, type: _STRING_ },
		{ id: ZaGlobalConfig.A2_mobileAppAuthConnectionCheckResult, ref: ZaGlobalConfig.A2_mobileAppAuthConnectionCheckResult, type:_STRING_ },

		// csrf check
		{ id: ZaGlobalConfig.A_zimbraCsrfRefererCheckEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraCsrfRefererCheckEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
		{ id: ZaGlobalConfig.A_zimbraCsrfAllowedRefererHosts, ref: "attrs/" + ZaGlobalConfig.A_zimbraCsrfAllowedRefererHosts, type: _LIST_, listItem: { type: _STRING_ } },
        // web client authentication
        { id: ZaGlobalConfig.A_zimbraMailSSLClientCertMode, ref: "attrs/" + ZaGlobalConfig.A_zimbraMailSSLClientCertMode, type: _STRING_, choices: ["Disabled", "NeedClientAuth", "WantClientAuth"] },
        { id: ZaGlobalConfig.A_zimbraMailSSLClientCertPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraMailSSLClientCertPort, type: _PORT_ },
        { id: ZaGlobalConfig.A_zimbraMailSSLProxyClientCertPort, ref: "attrs/" + ZaGlobalConfig.A_zimbraMailSSLProxyClientCertPort, type: _PORT_ },
        { id: ZaGlobalConfig.A_zimbraReverseProxyMailMode, ref: "attrs/" + ZaGlobalConfig.A_zimbraReverseProxyMailMode, type: _STRING_, choices: ["http", "https", "both", "mixed", "redirect"] },
        { id: ZaGlobalConfig.A_zimbraReverseProxyClientCertMode, ref: "attrs/" + ZaGlobalConfig.A_zimbraReverseProxyClientCertMode, type: _STRING_, choices: ["on", "off", "optional"] },
        { id: ZaGlobalConfig.A_zimbraMailSSLClientCertPrincipalMap, ref: "attrs/" + ZaGlobalConfig.A_zimbraMailSSLClientCertPrincipalMap, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraReverseProxyAdminIPAddress, ref: "attrs/" + ZaGlobalConfig.A_zimbraReverseProxyAdminIPAddress, type: _LIST_, listItem: { type: _STRING_ } },
        { id: ZaGlobalConfig.A_zimbraReverseProxyClientCertCA, ref: "attrs/" + ZaGlobalConfig.A_zimbraReverseProxyClientCertCA, type: _STRING_ },
        //skin properties
        { id: ZaGlobalConfig.A_zimbraSkinForegroundColor, ref: "attrs/" + ZaGlobalConfig.A_zimbraSkinForegroundColor, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraSkinBackgroundColor, ref: "attrs/" + ZaGlobalConfig.A_zimbraSkinBackgroundColor, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraSkinSecondaryColor, ref: "attrs/" + ZaGlobalConfig.A_zimbraSkinSecondaryColor, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraSkinSelectionColor, ref: "attrs/" + ZaGlobalConfig.A_zimbraSkinSelectionColor, type: _STRING_ },

        { id: ZaGlobalConfig.A_zimbraSkinLogoURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraSkinLogoURL, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraSkinLogoLoginBanner, ref: "attrs/" + ZaGlobalConfig.A_zimbraSkinLogoLoginBanner, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraSkinLogoAppBanner, ref: "attrs/" + ZaGlobalConfig.A_zimbraSkinLogoAppBanner, type: _STRING_ },

        // auto provision
        { id: ZaGlobalConfig.A_zimbraAutoProvBatchSize, type: _NUMBER_, ref: "attrs/" + ZaGlobalConfig.A_zimbraAutoProvBatchSize, maxInclusive: 2147483647, minInclusive: 0 },
        { id: ZaGlobalConfig.A_zimbraAutoProvPollingInterval, ref: "attrs/" + ZaGlobalConfig.A_zimbraAutoProvPollingInterval, type: _LIFETIME_NUMBER_, minInclusive: 0, fractionDigits: 0 },
        { id: ZaGlobalConfig.A_zimbraAutoProvNotificationSubject, ref: "attrs/" + ZaGlobalConfig.A_zimbraAutoProvNotificationSubject, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraAutoProvNotificationBody, ref: "attrs/" + ZaGlobalConfig.A_zimbraAutoProvNotificationBody, type: _STRING_ },

        // help URL
        { id: ZaGlobalConfig.A_zimbraHelpAdminURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraHelpAdminURL, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraHelpDelegatedURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraHelpDelegatedURL, type: _STRING_ },
        //interop
        { id: ZaGlobalConfig.A_zimbraFreebusyExchangeAuthUsername, ref: "attrs/" + ZaGlobalConfig.A_zimbraFreebusyExchangeAuthUsername, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraFreebusyExchangeAuthPassword, ref: "attrs/" + ZaGlobalConfig.A_zimbraFreebusyExchangeAuthPassword, type: _STRING_ },
        {
            id: ZaGlobalConfig.A_zimbraFreebusyExchangeAuthScheme, ref: "attrs/" + ZaGlobalConfig.A_zimbraFreebusyExchangeAuthScheme,
            type: _ENUM_, choices: ZaSettings.authorizationScheme
        },
        {
            id: ZaGlobalConfig.A_zimbraFreebusyExchangeServerType, ref: "attrs/" + ZaGlobalConfig.A_zimbraFreebusyExchangeServerType,
            type: _ENUM_, choices: ZaSettings.exchangeServerType
        },
        { id: ZaGlobalConfig.A_zimbraFreebusyExchangeURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraFreebusyExchangeURL, type: _STRING_ },
        { id: ZaGlobalConfig.A_zimbraFreebusyExchangeUserOrg, ref: "attrs/" + ZaGlobalConfig.A_zimbraFreebusyExchangeUserOrg, type: _STRING_ },
        { id: ZaGlobalConfig.A2_blocked_extension_selection, type: _LIST_ },
        { id: ZaGlobalConfig.A2_common_extension_selection, type: _LIST_ },
        { id: ZaGlobalConfig.A2_retentionPoliciesKeep, type: _LIST_ },
        { id: ZaGlobalConfig.A2_retentionPoliciesPurge, type: _LIST_ },
        { id: ZaGlobalConfig.A2_retentionPoliciesKeep_Selection, type: _LIST_ },
        { id: ZaGlobalConfig.A2_retentionPoliciesPurge_Selection, type: _LIST_ },
        { id: ZaGlobalConfig.A2_registeredDevice, type: _LIST_ },
        { id: ZaGlobalConfig.A2_registeredDevice_Selection, type: _LIST_ },

        //Ephemeral Backend
        { id: ZaGlobalConfig.A_zimbraEphemeralBackendURL, ref: "attrs/" + ZaGlobalConfig.A_zimbraEphemeralBackendURL, type: _STRING_, maxLength: 128 },

        // Native mobile app
        { id: ZaGlobalConfig.A_zimbraMobilePushNotificationEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraMobilePushNotificationEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraPushNotificationPayloadMode, ref: "attrs/" + ZaGlobalConfig.A_zimbraPushNotificationPayloadMode, type: _ENUM_, choices: ZaSettings.pushNotificationPayloadModeChoices },
        { id: ZaGlobalConfig.A_zimbraPushNotificationDisclosureLevel, ref: "attrs/" + ZaGlobalConfig.A_zimbraPushNotificationDisclosureLevel, type: _ENUM_, choices: ZaSettings.pushNotificationDisclosureLevelChoices },
        { id: ZaGlobalConfig.A_zimbraOAuthPersistentSessionEnabled, ref: "attrs/" + ZaGlobalConfig.A_zimbraOAuthPersistentSessionEnabled, type: _ENUM_, choices: ZaModel.BOOLEAN_CHOICES },
        { id: ZaGlobalConfig.A_zimbraOAuthAccessTokenLifetime, ref: "attrs/" + ZaGlobalConfig.A_zimbraOAuthAccessTokenLifetime, type: _LIFETIME_ },
        { id: ZaGlobalConfig.A_zimbraOAuthRefreshTokenLifetime, ref: "attrs/" + ZaGlobalConfig.A_zimbraOAuthRefreshTokenLifetime, type: _LIFETIME_ }
    ]
}
