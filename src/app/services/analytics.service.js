(function() {
  'use strict';
  angular.module('orderTrackingApp').factory('AnalyticsService', ['$http', function($http) {
    var service = {
      logTrackingEngagement: logTrackingEngagement,
      logSupportContact: logSupportContact,
      logException: logException
    };
    return service;
    function logTrackingEngagement(orderId) {
      return $http.post('/api/analytics/tracking-engagement', { orderId: orderId, timestamp: Date.now() });
    }
    function logSupportContact(orderId, exceptionType) {
      return $http.post('/api/analytics/support-contact', { orderId: orderId, exceptionType: exceptionType, timestamp: Date.now() });
    }
    function logException(orderId, exceptionType, severity) {
      return $http.post('/api/analytics/exception', { orderId: orderId, exceptionType: exceptionType, severity: severity, timestamp: Date.now() });
    }
  }]);
})();