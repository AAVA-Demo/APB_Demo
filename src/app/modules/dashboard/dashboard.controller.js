(function(){
'use strict';
class DashboardController{
constructor($scope,KpiDataService,DataRefreshService){
var vm=this;
vm.kpi=null;
vm.loading=true;
vm.error=null;
KpiDataService.getKpiData().then(function(kpi){
vm.kpi=kpi;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
DataRefreshService.startAutoRefresh(function(kpi){
vm.kpi=kpi;
$scope.$apply();
},30000);
$scope.$on('$destroy',function(){
DataRefreshService.stopAutoRefresh();
});
}
}
DashboardController.$inject=['$scope','KpiDataService','DataRefreshService'];
angular.module('creditCard.dashboard').controller('DashboardController',DashboardController);
})();