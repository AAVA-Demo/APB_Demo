(function() {
  'use strict';
  angular.module('fraudAlertApp').service('AuditService', ['$http', '$q', function($http, $q) {
    var baseUrl = '/api/audit';
    this.logEvent = function(eventType, entityId, details) {
      var auditRecord = {eventType: eventType, entityId: entityId, details: details, timestamp: new Date()};
      return $http.post(baseUrl, auditRecord).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Audit log failed:', error);
      });
    };
    this.getAuditTrail = function(entityId) {
      return $http.get(baseUrl + '/' + entityId).then(function(response) {
        return response.data;
      });
    };
  }]);
})();