(function() {
'use strict';
angular.module('creditCardApp.dashboard').directive('dashboardKpiWidget', function() {
return {
restrict: 'E',
scope: {
label: '@',
value: '=',
icon: '@',
format: '@'
},
templateUrl: 'src/app/dashboard/views/kpiWidget.html',
link: function(scope) {
scope.formattedValue = function() {
if(!scope.value && scope.value !== 0) return 'N/A';
if(scope.format === 'currency') {
return '$' + parseFloat(scope.value).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
} else if(scope.format === 'percentage') {
return scope.value + '%';
}
return scope.value;
};
}
};
});
})();