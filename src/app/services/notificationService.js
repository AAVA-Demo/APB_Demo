(function() {
  'use strict';
  angular.module('creditCardApp').service('NotificationService', ['$timeout', function($timeout) {
    var self = this;
    self.notifications = [];
    self.show = function(message, type) {
      var notification = {
        message: message,
        type: type || 'info',
        id: Date.now()
      };
      self.notifications.push(notification);
      $timeout(function() {
        var index = self.notifications.indexOf(notification);
        if (index > -1) {
          self.notifications.splice(index, 1);
        }
      }, 5000);
    };
    self.error = function(message) {
      self.show(message, 'error');
    };
    self.success = function(message) {
      self.show(message, 'success');
    };
    self.info = function(message) {
      self.show(message, 'info');
    };
  }]);
})();