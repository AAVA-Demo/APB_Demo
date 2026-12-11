(function() {
  'use strict';
  angular.module('dashboard.module')
    .directive('kpiCard', ['$filter', kpiCard]);
  function kpiCard($filter) {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        icon: '@',
        type: '@'
      },
      template: `
        <div class="panel panel-default kpi-card">
          <div class="panel-body">
            <div class="row">
              <div class="col-xs-3">
                <i class="glyphicon glyphicon-{{icon}} kpi-icon"></i>
              </div>
              <div class="col-xs-9 text-right">
                <div class="kpi-title">{{title}}</div>
                <div class="kpi-value">{{formattedValue}}</div>
              </div>
            </div>
          </div>
        </div>
      `,
      link: (scope) => {
        scope.$watch('value', (newVal) => {
          if (scope.type === 'currency') {
            scope.formattedValue = $filter('currency')(newVal, '$');
          } else {
            scope.formattedValue = $filter('number')(newVal, 2);
          }
        });
      }
    };
  }
})();