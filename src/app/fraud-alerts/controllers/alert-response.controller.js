(function() {
  'use strict';
  angular.module('fraudAlertApp').controller('AlertResponseController', ['AlertService', 'AuthService', 'AuditService', 'FraudCaseService', '$scope', function(AlertService, AuthService, AuditService, FraudCaseService, $scope) {
    var vm = this;
    vm.confirmTransaction = function(alert) {
      var customerId = alert.customerId;
      AuthService.verifyIdentity(customerId).then(function(token) {
        return AlertService.recordResponse(alert.alertId, 'CONFIRMED');
      }).then(function(result) {
        alert.status = 'CONFIRMED';
        alert.message = 'Thank you for confirming this transaction';
      }).catch(function(error) {
        alert.error = 'Failed to confirm transaction';
      });
    };
    vm.reportTransaction = function(alert) {
      var customerId = alert.customerId;
      AuthService.performStepUpAuth(customerId).then(function(token) {
        return AlertService.recordResponse(alert.alertId, 'REPORTED');
      }).then(function(result) {
        return FraudCaseService.createFraudCase(alert.alertId, alert.transactionDetails.transactionId, customerId, alert.transactionDetails.cardId);
      }).then(function(fraudCase) {
        alert.status = 'REPORTED';
        alert.message = 'Your card has been secured and a fraud case has been created';
      }).catch(function(error) {
        alert.error = 'Failed to report transaction';
      });
    };
  }]);
})();