(function() {
'use strict';
angular.module('creditCardApp.dashboard').directive('dashboardKpi', dashboardKpi);
dashboardKpi.$inject = ['$filter'];
function dashboardKpi($filter) {
return {
restrict: 'E',
scope: {title: '@', value: '=', type: '@'},
template: '<div class="kpi-card"><h4>{{title}}</h4><p class="kpi-value">{{formattedValue}}</p></div>',
link: function(scope, element, attrs) {
scope.$watch('value', function(newVal) {
if (scope.type === 'currency') {
scope.formattedValue = $filter('currency')(newVal);
} else {
scope.formattedValue = newVal;
}
});
}
};
}
})();