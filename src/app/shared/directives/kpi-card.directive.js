(function() {
'use strict';
angular.module('creditCardApp').directive('kpiCard', ['$filter', function($filter) {
return {
restrict: 'E',
scope: {title: '@', value: '=', icon: '@'},
template: '<div class="kpi-card"><div class="kpi-icon"><i class="glyphicon glyphicon-{{icon}}"></i></div><div class="kpi-content"><h4>{{title}}</h4><h2>{{value | currency:"$":0}}</h2></div></div>'
};
}]);
})();