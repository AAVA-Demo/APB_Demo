(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('NotificationService', ['$timeout', function($timeout) {
      var self = this;
      self.messages = [];
      self.show = function(message, type) {
        var notification = { message: message, type: type || 'info' };
        self.messages.push(notification);
        $timeout(function() {
          var index = self.messages.indexOf(notification);
          if (index > -1) {
            self.messages.splice(index, 1);
          }
        }, 5000);
      };
      self.error = function(message) {
        self.show(message, 'danger');
      };
      self.success = function(message) {
        self.show(message, 'success');
      };
      self.info = function(message) {
        self.show(message, 'info');
      };
    }]);
})();