(function(){
'use strict';
angular.module('app.dashboard').directive('kpiWidget',kpiWidget);
function kpiWidget(){
return{restrict:'E',scope:{title:'@',value:'=',icon:'@',color:'@'},template:'<div class="kpi-widget card" ng-class="color"><div class="card-body"><div class="d-flex justify-content-between align-items-center"><div><h6 class="text-muted mb-1">{{title}}</h6><h3 class="mb-0">{{value | currency}}</h3></div><div class="kpi-icon"><i class="{{icon}}"></i></div></div></div></div>'};
}
})();