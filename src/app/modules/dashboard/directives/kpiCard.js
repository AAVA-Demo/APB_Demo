(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',kpiCard);
function kpiCard(){
return{restrict:'E',scope:{label:'@',value:'=',icon:'@',color:'@'},template:'<div class="kpi-card panel" ng-class="color"><div class="panel-body"><div class="row"><div class="col-xs-3"><i class="{{icon}} kpi-icon"></i></div><div class="col-xs-9 text-right"><div class="kpi-value">{{value|currency:"₹":0}}</div><div class="kpi-label">{{label}}</div></div></div></div></div>',link:function(scope,element,attrs){if(!scope.color){scope.color='panel-default';}}};
}
})();