(function() {
  'use strict';
  angular.module('orderTracking').component('statusTimeline', {
    templateUrl: 'src/app/order-tracking/components/status-timeline.html',
    bindings: {
      stages: '<'
    },
    controller: function() {
      var ctrl = this;
      ctrl.getIconClass = function(status) {
        return 'timeline-icon ' + status;
      };
    }
  });
})();