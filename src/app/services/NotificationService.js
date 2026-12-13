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
    }]);
})();