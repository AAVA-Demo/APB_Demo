(function() {
  'use strict';
  angular.module('creditCard.dashboard').component('kpiCard', {
    bindings: {
      label: '@',
      value: '<',
      icon: '@'
    },
    template: '<div class="kpi-card">' +
              '<div class="kpi-icon">{{$ctrl.icon}}</div>' +
              '<div class="kpi-label">{{$ctrl.label}}</div>' +
              '<div class="kpi-value">₹{{$ctrl.value | number:0}}</div>' +
              '</div>'
  });
})();