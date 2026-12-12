(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('NotificationService', [NotificationService]);
  function NotificationService() {
    var service = this;
    service.showError = function(message) {
      alert('Error: ' + message);
    };
    service.showSuccess = function(message) {
      alert('Success: ' + message);
    };
    service.showInfo = function(message) {
      alert('Info: ' + message);
    };
  }
})();