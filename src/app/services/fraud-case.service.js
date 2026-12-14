(function() {
  'use strict';
  angular.module('fraudAlertApp').service('FraudCaseService', ['$http', '$q', 'AccountProtectionService', 'AuditService', function($http, $q, AccountProtectionService, AuditService) {
    var baseUrl = '/api/fraud-cases';
    this.createFraudCase = function(alertId, transactionId, customerId, cardId) {
      var fraudCase = {
        alertId: alertId,
        transactionId: transactionId,
        customerId: customerId,
        cardId: cardId,
        caseType: 'UNAUTHORIZED_TRANSACTION',
        status: 'CREATED',
        protectionActions: [],
        createdAt: new Date()
      };
      return $http.post(baseUrl, fraudCase).then(function(response) {
        var caseId = response.data.caseId;
        AuditService.logEvent('FRAUD_CASE_CREATED', caseId, fraudCase);
        return AccountProtectionService.initiateProtection(caseId, cardId).then(function(protectionResult) {
          return response.data;
        });
      });
    };
    this.getCaseStatus = function(caseId) {
      return $http.get(baseUrl + '/' + caseId).then(function(response) {
        return response.data;
      });
    };
    this.getAllCases = function() {
      return $http.get(baseUrl).then(function(response) {
        return response.data;
      });
    };
    this.updateCaseStatus = function(caseId, status) {
      return $http.patch(baseUrl + '/' + caseId + '/status', {status: status}).then(function(response) {
        AuditService.logEvent('CASE_STATUS_UPDATED', caseId, {status: status});
        return response.data;
      });
    };
  }]);
})();