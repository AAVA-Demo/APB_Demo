(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('kpiCard', kpiCard);
  function kpiCard() {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        icon: '@',
        cssClass: '@'
      },
      template: '<div class="kpi-card" ng-class="cssClass">' +
                '  <div class="icon" ng-if="icon">{{icon}}</div>' +
                '  <h3>{{label}}</h3>' +
                '  <div class="value">{{value | currency:"₹":0}}</div>' +
                '</div>'
    };
  }
})();