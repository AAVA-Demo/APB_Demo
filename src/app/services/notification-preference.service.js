(function() {
  'use strict';
  angular.module('fraudAlertApp').service('NotificationPreferenceService', ['$http', '$q', function($http, $q) {
    var baseUrl = '/api/preferences';
    this.getPreferences = function(customerId) {
      return $http.get(baseUrl + '/' + customerId).then(function(response) {
        return response.data;
      }).catch(function() {
        return {primaryChannel: 'PUSH', fallbackChannel: 'SMS'};
      });
    };
    this.updatePreferences = function(customerId, preferences) {
      return $http.put(baseUrl + '/' + customerId, preferences).then(function(response) {
        return response.data;
      });
    };
  }]);
})();