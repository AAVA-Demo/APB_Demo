(function() {
'use strict';
angular.module('dashboardModule').component('kpiCard', {
bindings: {
label: '@',
value: '<',
icon: '@',
color: '@'
},
template: '<div class="kpi-card" ng-style="{borderLeftColor: $ctrl.color}"><div class="kpi-icon"><i class="glyphicon" ng-class="$ctrl.icon"></i></div><div class="kpi-content"><div class="kpi-label">{{$ctrl.label}}</div><div class="kpi-value">{{$ctrl.value | currency}}</div></div></div>'
});
})();