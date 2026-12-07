(function() {
  'use strict';
  angular.module('orderTracking').component('etaDisplay', {
    templateUrl: 'src/app/order-tracking/components/eta-display.html',
    bindings: {
      eta: '<',
      label: '@'
    }
  });
})();