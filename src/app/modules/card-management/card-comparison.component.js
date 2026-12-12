(function() {
  'use strict';
  angular.module('creditCard.management')
    .component('cardComparison', {
      templateUrl: 'src/app/modules/card-management/card-comparison.template.html',
      bindings: {
        comparison: '<'
      }
    });
})();