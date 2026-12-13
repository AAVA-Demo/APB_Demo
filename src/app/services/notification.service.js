(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('notificationService', ['$timeout', function($timeout) {
      var self = this;
      
      self.showSuccess = function(message) {
        self.show(message, 'success');
      };
      
      self.showError = function(message) {
        self.show(message, 'danger');
      };
      
      self.showWarning = function(message) {
        self.show(message, 'warning');
      };
      
      self.show = function(message, type) {
        var alertHtml = '<div class="alert alert-' + type + ' alert-dismissible" role="alert" style="position:fixed;top:70px;right:20px;z-index:9999;min-width:300px;">' +
          '<button type="button" class="close" data-dismiss="alert">&times;</button>' + message + '</div>';
        var alertElement = angular.element(alertHtml);
        angular.element('body').append(alertElement);
        $timeout(function() {
          alertElement.fadeOut(function() {
            alertElement.remove();
          });
        }, 3000);
      };
    }]);
})();