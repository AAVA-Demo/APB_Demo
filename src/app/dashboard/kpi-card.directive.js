(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',kpiCard);
function kpiCard(){
return{restrict:'E',scope:{label:'@',value:'<',icon:'@',trend:'<'},template:'<div class="kpi-card"><div class="row"><div class="col-8"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{value | currency:"₹":0}}</div><div ng-if="trend" class="text-muted small"><i class="fas" ng-class="{\"fa-arrow-up text-success\":trend>0,\"fa-arrow-down text-danger\":trend<0}"></i> {{trend}}%</div></div><div class="col-4 text-right"><i class="fas kpi-icon" ng-class="icon"></i></div></div></div>'};
}
})();