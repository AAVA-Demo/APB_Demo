angular.module('creditCardDashboard').directive('kpiCard', [function() {
return {
restrict: 'E',
scope: {title: '=', value: '=', icon: '=', color: '='},
template: '<div class="panel panel-{{color}}"><div class="panel-heading"><h3 class="panel-title"><span class="glyphicon {{icon}}"></span> {{title}}</h3></div><div class="panel-body"><h2>₹{{value | number}}</h2></div></div>'
};
}]);