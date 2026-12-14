(function() {
  'use strict';
  angular.module('fraudAlertApp').service('RiskScoringService', ['$http', '$q', 'ConfigService', function($http, $q, ConfigService) {
    var baseUrl = '/api/risk-engine';
    this.evaluateRisk = function(transaction) {
      var payload = {
        transactionId: transaction.transactionId,
        amount: transaction.amount,
        merchantName: transaction.merchantName,
        merchantCategory: transaction.merchantCategory,
        location: transaction.location,
        timestamp: transaction.timestamp,
        channel: transaction.channel
      };
      return $http.post(baseUrl + '/score', payload).then(function(response) {
        var riskDecision = {
          decisionId: response.data.decisionId,
          transactionId: transaction.transactionId,
          riskScore: response.data.riskScore,
          riskBand: response.data.riskBand,
          modelVersion: response.data.modelVersion,
          signals: response.data.signals,
          timestamp: new Date()
        };
        return riskDecision;
      });
    };
    this.getModelVersion = function() {
      return $http.get(baseUrl + '/version').then(function(response) {
        return response.data.version;
      });
    };
  }]);
})();