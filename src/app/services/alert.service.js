(function() {
  'use strict';
  angular.module('fraudAlertApp').service('AlertService', ['$http', '$q', 'AuditService', function($http, $q, AuditService) {
    var baseUrl = '/api/alerts';
    this.createAlert = function(transactionId, customerId, severity) {
      var alert = {
        transactionId: transactionId,
        customerId: customerId,
        severity: severity,
        status: 'CREATED',
        createdAt: new Date()
      };
      return $http.post(baseUrl, alert).then(function(response) {
        AuditService.logEvent('ALERT_CREATED', response.data.alertId, {transactionId: transactionId});
        return response.data;
      });
    };
    this.getAlertDetails = function(alertId) {
      return $http.get(baseUrl + '/' + alertId).then(function(response) {
        return response.data;
      });
    };
    this.getActiveAlerts = function(customerId) {
      return $http.get(baseUrl + '/customer/' + customerId + '/active').then(function(response) {
        return response.data;
      });
    };
    this.recordResponse = function(alertId, responseType) {
      var payload = {alertId: alertId, response: responseType, timestamp: new Date()};
      return $http.post(baseUrl + '/' + alertId + '/response', payload).then(function(response) {
        AuditService.logEvent(responseType === 'CONFIRMED' ? 'ALERT_CONFIRMED' : 'ALERT_REPORTED', alertId, payload);
        return response.data;
      });
    };
    this.updateAlertStatus = function(alertId, status) {
      return $http.patch(baseUrl + '/' + alertId + '/status', {status: status}).then(function(response) {
        return response.data;
      });
    };
  }]);
})();