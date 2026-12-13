(function() {
'use strict';
angular.module('ccDashboardModule').directive('kpiCard', function() {
return {
restrict: 'E',
scope: {
config: '='
},
templateUrl: 'src/app/dashboard/views/kpi-card.html',
link: function(scope) {
scope.formatValue = function(value) {
if (typeof value === 'number') {
return '$' + value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}
return value;
};
}
};
});
})();