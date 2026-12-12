(function(){
'use strict';
angular.module('creditCard.overview').controller('DashboardOverviewController',DashboardOverviewController);
DashboardOverviewController.$inject=['KPIAggregationService','DataRefreshService','AuthService','$scope'];
function DashboardOverviewController(KPIAggregationService,DataRefreshService,AuthService,$scope){
const vm=this;
vm.kpiOverview={};
vm.loading=true;
vm.error=null;
activate();
function activate(){
const userId=AuthService.getUserId();
loadKPIs(userId);
DataRefreshService.startAutoRefresh(()=>refreshKPIs(userId),30000);
$scope.$on('$destroy',()=>DataRefreshService.stopAutoRefresh());
}
function loadKPIs(userId){
vm.loading=true;
KPIAggregationService.getConsolidatedKPIs(userId).then(kpis=>{vm.kpiOverview=kpis;vm.loading=false;}).catch(err=>{vm.error='Failed to load overview';vm.loading=false;});
}
function refreshKPIs(userId){
KPIAggregationService.refreshKPIs(userId).then(kpis=>vm.kpiOverview=kpis);
}
}
})();