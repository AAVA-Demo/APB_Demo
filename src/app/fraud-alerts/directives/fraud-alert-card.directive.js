(function() {
  'use strict';
  angular.module('fraudAlertApp').directive('fraudAlertCard', ['AlertService', function(AlertService) {
    return {
      restrict: 'A',
      scope: {alert: '='},
      template: '<div class="alert-card">' +
        '<h4>Suspicious Transaction Alert</h4>' +
        '<div class="transaction-detail"><strong>Amount:</strong> {{alert.transactionDetails.amount | currency:alert.transactionDetails.currency}}</div>' +
        '<div class="transaction-detail"><strong>Merchant:</strong> {{alert.transactionDetails.merchantName}}</div>' +
        '<div class="transaction-detail"><strong>Date:</strong> {{alert.transactionDetails.timestamp | date:"short"}}</div>' +
        '<div class="transaction-detail"><strong>Location:</strong> {{alert.transactionDetails.location.country}}</div>' +
        '<div class="transaction-detail"><strong>Card:</strong> **** **** **** {{alert.transactionDetails.maskedCardNumber}}</div>' +
        '<div class="action-buttons" ng-if="alert.status === \'DELIVERED\' || alert.status === \'VIEWED\'"><button class="btn btn-success" ng-click="confirmTransaction()">Yes, this was me</button> <button class="btn btn-danger" ng-click="reportTransaction()">No, I don\'t recognize this</button></div>' +
        '<div ng-if="alert.message" class="alert alert-info">{{alert.message}}</div>' +
        '<div ng-if="alert.error" class="alert alert-danger">{{alert.error}}</div>' +
        '</div>',
      controller: ['$scope', 'AlertService', 'AuthService', 'FraudCaseService', function($scope, AlertService, AuthService, FraudCaseService) {
        $scope.confirmTransaction = function() {
          var customerId = $scope.alert.customerId;
          AuthService.verifyIdentity(customerId).then(function(token) {
            return AlertService.recordResponse($scope.alert.alertId, 'CONFIRMED');
          }).then(function(result) {
            $scope.alert.status = 'CONFIRMED';
            $scope.alert.message = 'Thank you for confirming this transaction';
          }).catch(function(error) {
            $scope.alert.error = 'Failed to confirm transaction';
          });
        };
        $scope.reportTransaction = function() {
          var customerId = $scope.alert.customerId;
          AuthService.performStepUpAuth(customerId).then(function(token) {
            return AlertService.recordResponse($scope.alert.alertId, 'REPORTED');
          }).then(function(result) {
            return FraudCaseService.createFraudCase($scope.alert.alertId, $scope.alert.transactionDetails.transactionId, customerId, $scope.alert.transactionDetails.cardId);
          }).then(function(fraudCase) {
            $scope.alert.status = 'REPORTED';
            $scope.alert.message = 'Your card has been secured and a fraud case has been created';
          }).catch(function(error) {
            $scope.alert.error = 'Failed to report transaction';
          });
        };
      }]
    };
  }]);
})();