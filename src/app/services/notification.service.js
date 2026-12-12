(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('NotificationService', [function() {
      this.showError = function(message) {
        alert('Error: ' + message);
      };
      this.showSuccess = function(message) {
        alert('Success: ' + message);
      };
      this.showInfo = function(message) {
        alert('Info: ' + message);
      };
    }]);
})();