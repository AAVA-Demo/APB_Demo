(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{metric:'='},
template:'<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title"><span class="glyphicon {{metric.icon}}"></span> {{metric.name}}</h3></div><div class="panel-body"><h2>{{metric.value | currency}}</h2></div></div>'
};
}]);
})();