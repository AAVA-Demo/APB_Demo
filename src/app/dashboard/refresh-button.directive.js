(function(){
'use strict';
angular.module('dashboardModule').directive('refreshButton',['DashboardService',function(DashboardService){
return{
restrict:'E',
scope:{onRefresh:'&'},
template:'<button class="btn btn-primary refresh-btn" ng-click="refresh()" ng-disabled="loading"><span ng-if="loading" class="glyphicon glyphicon-refresh spinning"></span> Refresh</button>',
link:function(scope){
scope.loading=false;
scope.refresh=function(){
scope.loading=true;
scope.onRefresh();
setTimeout(function(){
scope.loading=false;
scope.$apply();
},1000);
};
}
};
}]);
})();