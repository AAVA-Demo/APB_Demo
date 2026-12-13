(function(){
'use strict';
angular.module('creditCardDashboard').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{title:'@',value:'@',icon:'@'},
template:'<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title"><i class="glyphicon {{icon}}"></i> {{title}}</h3></div><div class="panel-body"><h2 class="kpi-value">{{value}}</h2></div></div>'
};
}]);
})();