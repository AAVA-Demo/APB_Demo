(function(){
'use strict';
angular.module('dashboardModule').directive('refreshButton',['KPIAggregationService',function(KPIAggregationService){
return{
restrict:'E',
scope:{onRefresh:'&'},
template:'<button class="btn btn-primary" ng-click="refresh()"><span class="glyphicon glyphicon-refresh"></span> Refresh</button>',
link:function(scope){
scope.refresh=function(){
if(scope.onRefresh){
scope.onRefresh();
}
};
}
};
}]);
})();