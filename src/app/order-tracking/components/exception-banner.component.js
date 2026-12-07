(function() {
  'use strict';
  angular.module('orderTracking').component('exceptionBanner', {
    templateUrl: 'src/app/order-tracking/components/exception-banner.html',
    bindings: {
      exception: '<',
      onContactSupport: '&',
      onRetry: '&'
    },
    controller: function() {
      var ctrl = this;
      ctrl.getAlertClass = function() {
        if (!ctrl.exception) return '';
        switch (ctrl.exception.severity) {
          case 'error': return 'alert-danger';
          case 'warning': return 'alert-warning';
          case 'info': return 'alert-info';
          default: return 'alert-info';
        }
      };
    }
  });
})();