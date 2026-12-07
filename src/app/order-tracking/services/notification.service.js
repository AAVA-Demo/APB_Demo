(function() {
  'use strict';
  angular.module('orderTracking').factory('NotificationService', ['$http', function($http) {
    var service = {
      triggerDelayAlert: triggerDelayAlert,
      triggerCancellationAlert: triggerCancellationAlert
    };
    return service;
    function triggerDelayAlert(orderId, revisedETA) {
      return $http.post('/api/notifications/delay', { orderId: orderId, revisedETA: revisedETA });
    }
    function triggerCancellationAlert(orderId, reason) {
      return $http.post('/api/notifications/cancellation', { orderId: orderId, reason: reason });
    }
  }]);
})();