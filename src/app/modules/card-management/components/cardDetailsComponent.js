(function() {
  'use strict';
  angular.module('cardManagement.module')
    .component('cardDetails', {
      templateUrl: 'src/app/modules/card-management/views/card-details.html',
      bindings: {
        card: '<',
        spendSummary: '<',
        onClose: '&'
      },
      controller: [function() {
        var ctrl = this;
      }]
    });
})();