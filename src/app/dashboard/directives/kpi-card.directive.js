(function() {
'use strict';
angular.module('creditCardApp.dashboard').directive('kpiCard', [kpiCard]);
function kpiCard() {
return {restrict: 'E', scope: {title: '=', value: '=', format: '=', icon: '=', color: '='}, template: '<div class="kpi-card panel panel-{{color}}"><div class="panel-body"><div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div><div class="kpi-content"><h4 class="kpi-title">{{title}}</h4><p class="kpi-value">{{displayValue}}</p></div></div></div>', link: function(scope) {
scope.$watch('value', function(newVal) {
if (scope.format === 'currency') {
scope.displayValue = '₹' + (newVal || 0).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
} else {
scope.displayValue = newVal || 0;
}
});
}};
}
})();