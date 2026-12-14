(function() {
  'use strict';
  angular.module('fraudAlertApp').service('NotificationService', ['$http', '$q', 'NotificationPreferenceService', 'AuditService', function($http, $q, NotificationPreferenceService, AuditService) {
    var baseUrl = '/api/notifications';
    var channelProviders = {PUSH: '/push', SMS: '/sms', EMAIL: '/email', IN_APP: '/in-app'};
    this.deliverAlert = function(alertId, customerId, transactionDetails) {
      var self = this;
      return NotificationPreferenceService.getPreferences(customerId).then(function(preferences) {
        var primaryChannel = preferences.primaryChannel || 'PUSH';
        return self.sendNotification(alertId, primaryChannel, transactionDetails).catch(function(error) {
          AuditService.logEvent('NOTIFICATION_FAILED', alertId, {channel: primaryChannel, error: error});
          var fallbackChannel = preferences.fallbackChannel || 'SMS';
          return self.sendNotification(alertId, fallbackChannel, transactionDetails);
        });
      });
    };
    this.sendNotification = function(alertId, channel, transactionDetails) {
      var payload = {alertId: alertId, channel: channel, transactionDetails: transactionDetails, sentAt: new Date()};
      return $http.post(baseUrl + channelProviders[channel], payload).then(function(response) {
        AuditService.logEvent('NOTIFICATION_DELIVERED', alertId, {channel: channel, status: 'DELIVERED'});
        return response.data;
      });
    };
  }]);
})();