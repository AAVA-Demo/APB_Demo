(function() {
  'use strict';
  angular.module('fraudAlertApp').controller('FraudResponseController', ['FraudCaseService', 'AuthService', '$scope', function(FraudCaseService, AuthService, $scope) {
    var vm = this;
    vm.handleUnauthorizedReport = function(alertId, transactionId, customerId, cardId) {
      AuthService.performStepUpAuth(customerId).then(function(authToken) {
        return FraudCaseService.createFraudCase(alertId, transactionId, customerId, cardId);
      }).then(function(fraudCase) {
        vm.message = 'Your card has been secured. Case ID: ' + fraudCase.caseId;
      }).catch(function(error) {
        vm.error = 'Failed to secure your account. Please contact support.';
      });
    };
  }]);
})();