(function(){
'use strict';
angular.module('dashboardModule')
.directive('kpiCard',[function(){
return{
restrict:'E',
scope:{title:'@',value:'=',icon:'@',colorClass:'@'},
template:'<div class="panel panel-default kpi-card" ng-class="colorClass">'+
'<div class="panel-body">'+
'<div class="row">'+
'<div class="col-xs-3"><i class="glyphicon" ng-class="icon"></i></div>'+
'<div class="col-xs-9 text-right">'+
'<div class="kpi-value">{{value|currency:"₹":0}}</div>'+
'<div class="kpi-title">{{title}}</div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'
};
}]);
})();