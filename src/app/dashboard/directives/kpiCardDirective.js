(function(){
'use strict';
angular.module('dashboardModule')
.directive('kpiCard',[function(){
return{
restrict:'E',
scope:{title:'@',value:'=',currency:'@',icon:'@'},
template:'<div class="kpi-card"><div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div><div class="kpi-content"><h4>{{title}}</h4><h2>{{currency}} {{value | number:2}}</h2></div></div>'
};
}]);
})();