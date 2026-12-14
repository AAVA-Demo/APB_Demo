(function() {
  'use strict';
  angular.module('fraudAlertApp').service('FraudAlertService', ['$http', '$q', 'AuditService', function($http, $q, AuditService) {
    var baseUrl = '/api/fraud-alerts';
    this.createAlert = function(transactionId, customerId, severity) {
      var alert = {
        transactionId: transactionId,
        customerId: customerId,
        severity: severity,
        status: 'CREATED',
        createdAt: new Date()
      };
      return $http.post(baseUrl, alert).then(function(response) {
        AuditService.logEvent('FRAUD_ALERT_CREATED', response.data.alertId, {transactionId: transactionId, severity: severity});
        return response.data;
      });
    };
    this.getAlertMetrics = function() {
      return $http.get(baseUrl + '/metrics').then(function(response) {
        return response.data;
      });
    };
  }]);
})();