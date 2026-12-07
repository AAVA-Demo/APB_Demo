(function() {
  'use strict';
  angular.module('orderTracking').controller('ExceptionHandlerController', ['$scope', '$interval', 'OrderManagementService', 'ETAService', 'NotificationService', 'SupportService', 'AnalyticsService', function($scope, $interval, OrderManagementService, ETAService, NotificationService, SupportService, AnalyticsService) {
    var vm = this;
    vm.orderId = $scope.orderId;
    vm.exception = null;
    vm.lastKnownState = null;
    vm.isOnline = navigator.onLine;
    vm.contactSupport = contactSupport;
    vm.retry = retry;
    var pollingInterval;
    init();
    function init() {
      pollOrderState();
      pollingInterval = $interval(pollOrderState, 30000);
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);
    }
    function pollOrderState() {
      OrderManagementService.getOrderState(vm.orderId).then(function(state) {
        vm.lastKnownState = state;
        if (state.exceptionFlag) {
          handleException(state.exceptionFlag);
        }
      }).catch(function() {
        if (vm.lastKnownState) {
          vm.exception = {
            exceptionType: 'network',
            message: 'Connection lost. Showing last known state.',
            severity: 'info'
          };
        }
      });
    }
    function handleException(exceptionType) {
      if (exceptionType === 'delay') {
        ETAService.getRevisedETA(vm.orderId).then(function(eta) {
          var previousETA = vm.lastKnownState.eta;
          var delayMinutes = calculateDelayMinutes(previousETA, eta.estimatedArrival);
          if (delayMinutes > 15) {
            vm.exception = {
              exceptionType: 'delay',
              message: 'Your order is delayed by approximately ' + delayMinutes + ' minutes.',
              severity: 'warning',
              revisedETA: eta.estimatedArrival,
              delayReason: 'High order volume'
            };
            NotificationService.triggerDelayAlert(vm.orderId, eta.estimatedArrival);
            AnalyticsService.logException(vm.orderId, 'delay', 'warning');
          }
        });
      } else if (exceptionType === 'cancellation') {
        OrderManagementService.getCancellationInfo(vm.orderId).then(function(info) {
          vm.exception = {
            exceptionType: 'cancellation',
            message: 'Your order has been cancelled. ' + info.cancellationReason,
            severity: 'error',
            cancellationInfo: info
          };
          NotificationService.triggerCancellationAlert(vm.orderId, info.cancellationReason);
          AnalyticsService.logException(vm.orderId, 'cancellation', 'error');
        });
      } else if (exceptionType === 'restaurant_pending') {
        vm.exception = {
          exceptionType: 'restaurant_pending',
          message: 'Waiting for restaurant to accept your order.',
          severity: 'info'
        };
      } else if (exceptionType === 'partner_missing') {
        vm.exception = {
          exceptionType: 'partner_missing',
          message: 'Searching for a delivery partner for your order.',
          severity: 'info'
        };
      }
    }
    function calculateDelayMinutes(previousETA, newETA) {
      var prev = new Date(previousETA).getTime();
      var current = new Date(newETA).getTime();
      return Math.round((current - prev) / 60000);
    }
    function contactSupport() {
      var exceptionType = vm.exception ? vm.exception.exceptionType : 'general';
      SupportService.routeToSupport(vm.orderId, exceptionType);
      AnalyticsService.logSupportContact(vm.orderId, exceptionType);
    }
    function retry() {
      vm.exception = null;
      pollOrderState();
    }
    function handleOnline() {
      vm.isOnline = true;
      retry();
      $scope.$apply();
    }
    function handleOffline() {
      vm.isOnline = false;
      vm.exception = {
        exceptionType: 'network',
        message: 'You are offline. Showing last known state.',
        severity: 'info'
      };
      $scope.$apply();
    }
    $scope.$on('$destroy', function() {
      if (pollingInterval) {
        $interval.cancel(pollingInterval);
      }
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    });
  }]);
})();