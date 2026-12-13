(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('NotificationService', [function() {
      this.error = function(message) {
        alert('ERROR: ' + message);
      };
      this.success = function(message) {
        alert('SUCCESS: ' + message);
      };
      this.info = function(message) {
        alert('INFO: ' + message);
      };
    }]);
})();