(function() {
  'use strict';
  angular.module('creditCard.management')
    .component('cardDetail', {
      templateUrl: 'src/app/modules/card-management/card-detail.template.html',
      bindings: {
        card: '<',
        onSelect: '&',
        isSelected: '<'
      },
      controller: function() {
        var ctrl = this;
        ctrl.selectCard = function() {
          ctrl.onSelect({card: ctrl.card});
        };
      }
    });
})();