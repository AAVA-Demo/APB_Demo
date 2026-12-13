(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('NotificationService', [function() {
      this.success = function(message) {
        alert('Success: ' + message);
      };
      this.error = function(message) {
        alert('Error: ' + message);
      };
      this.info = function(message) {
        alert('Info: ' + message);
      };
    }])
    .factory('ErrorInterceptor', ['$q', 'NotificationService', function($q, NotificationService) {
      return {
        responseError: function(rejection) {
          const message = rejection.data && rejection.data.message ? rejection.data.message : 'An error occurred';
          NotificationService.error(message);
          return $q.reject(rejection);
        }
      };
    }]);
})();