(function() {
'use strict';
angular.module('dashboardModule').directive('kpiCard', [function() {
return {
restrict: 'E',
scope: {
label: '@',
value: '=',
icon: '@',
color: '@'
},
template: '<div class="kpi-card" ng-class="color">' +
'<div class="kpi-icon"><i class="glyphicon" ng-class="icon"></i></div>' +
'<div class="kpi-content">' +
'<div class="kpi-label">{{label}}</div>' +
'<div class="kpi-value">{{value | currency}}</div>' +
'</div>' +
'</div>',
link: function(scope, element, attrs) {
if (!scope.color) {
scope.color = 'kpi-default';
}
}
};
}]);
})();