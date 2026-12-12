(function(){
'use strict';
angular.module('creditCardDashboard').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{title:'=',value:'=',icon:'=',color:'='},
template:'<div class="panel panel-{{color}}"><div class="panel-heading"><h4><span class="glyphicon {{icon}}"></span> {{title}}</h4></div><div class="panel-body"><h2>${{value | number:2}}</h2></div></div>'
};
}]);
})();