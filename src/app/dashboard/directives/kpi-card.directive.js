(function() {
'use strict';
angular.module('dashboardModule')
.directive('kpiCard', function() {
return {
restrict: 'E',
scope: {
kpiValue: '=',
kpiLabel: '@',
kpiIcon: '@'
},
template: '<div class="kpi-card">' +
'<div class="kpi-icon"><i class="glyphicon {{kpiIcon}}"></i></div>' +
'<div class="kpi-content">' +
'<h3 class="kpi-value">{{kpiValue | currency}}</h3>' +
'<p class="kpi-label">{{kpiLabel}}</p>' +
'</div>' +
'</div>',
link: function(scope, element, attrs) {
element.addClass('kpi-card-wrapper');
}
};
});
})();