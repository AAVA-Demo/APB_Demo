(function() {
  'use strict';
  angular.module('dashboard.module')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '@',
          icon: '@'
        },
        template: `
          <div class="kpi-card">
            <div class="kpi-icon">
              <span class="glyphicon glyphicon-{{icon}}"></span>
            </div>
            <div class="kpi-content">
              <h4>{{title}}</h4>
              <h2>{{value}}</h2>
            </div>
          </div>
        `
      };
    }]);
})();