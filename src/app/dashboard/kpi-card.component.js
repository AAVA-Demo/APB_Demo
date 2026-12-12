(function() {
  'use strict';
  angular.module('app.dashboard')
    .component('kpiCard', {
      bindings: {
        title: '@',
        value: '<',
        format: '@'
      },
      template: '<div class="kpi-card"><h3>{{$ctrl.title}}</h3><div class="value">{{$ctrl.formattedValue}}</div></div>',
      controller: [function() {
        var ctrl = this;
        ctrl.$onChanges = function() {
          if (ctrl.format === 'currency') {
            ctrl.formattedValue = '$' + (ctrl.value || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
          } else {
            ctrl.formattedValue = ctrl.value || 0;
          }
        };
      }]
    });
})();