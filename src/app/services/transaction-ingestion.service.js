(function() {
  'use strict';
  angular.module('fraudAlertApp').service('TransactionIngestionService', ['$http', '$q', 'RiskScoringService', 'PolicyDecisionService', 'FraudAlertService', 'AuditService', function($http, $q, RiskScoringService, PolicyDecisionService, FraudAlertService, AuditService) {
    var baseUrl = '/api/transactions';
    var processedTransactions = {};
    this.ingestTransaction = function(transaction) {
      if (processedTransactions[transaction.transactionId]) {
        return $q.resolve({status: 'DUPLICATE', transactionId: transaction.transactionId});
      }
      processedTransactions[transaction.transactionId] = true;
      return this.validateTransaction(transaction).then(function() {
        return RiskScoringService.evaluateRisk(transaction);
      }).then(function(riskDecision) {
        return PolicyDecisionService.applyPolicy(riskDecision).then(function(action) {
          if (action === 'ALERT') {
            return FraudAlertService.createAlert(transaction.transactionId, transaction.accountId, riskDecision.riskBand);
          }
          return {action: action, riskDecision: riskDecision};
        });
      }).then(function(result) {
        AuditService.logEvent('TRANSACTION_PROCESSED', transaction.transactionId, result);
        return result;
      });
    };
    this.validateTransaction = function(transaction) {
      if (!transaction.transactionId || !transaction.accountId || !transaction.amount) {
        return $q.reject({error: 'Invalid transaction format'});
      }
      return $q.resolve(transaction);
    };
  }]);
})();