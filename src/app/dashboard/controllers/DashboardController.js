(function(){
'use strict';
angular.module('app.dashboard')
.controller('DashboardController',['$scope','KPIAggregationService','RefreshService','AuthService',function($scope,KPIAggregationService,RefreshService,AuthService){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
AuthService.getUserId().then(function(userId){
vm.userId=userId;
vm.loadKPIs();
RefreshService.startAutoRefresh(function(kpis){
vm.kpis=kpis;
$scope.$apply();
},userId,60000);
}).catch(function(err){
vm.error='Authentication failed';
vm.loading=false;
});
};
vm.loadKPIs=function(){
vm.loading=true;
KPIAggregationService.getKPIs(vm.userId).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
$scope.$on('$destroy',function(){
RefreshService.stopAutoRefresh();
});
vm.init();
}]);
})();