(function(){
'use strict';
angular.module('creditCardDashboard').directive('dashboardKpi',[function(){
return{
restrict:'E',
scope:{title:'=',value:'=',icon:'='},
template:'<div class="panel panel-primary"><div class="panel-body"><div class="row"><div class="col-xs-3"><span class="glyphicon {{icon}} kpi-icon"></span></div><div class="col-xs-9 text-right"><div class="kpi-title">{{title}}</div><div class="kpi-value">${{value | number:2}}</div></div></div></div></div>'
};
}]);
})();