(function(){
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardController',['$scope','KPIAggregationService','DataRefreshService',function($scope,KPIAggregationService,DataRefreshService){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
KPIAggregationService.fetchKPIs().then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
vm.error=null;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadKPIs();
DataRefreshService.startRefresh(function(kpis){
vm.kpis=kpis;
$scope.$apply();
},30000);
$scope.$on('$destroy',function(){
DataRefreshService.stopRefresh();
});
}]);
})();