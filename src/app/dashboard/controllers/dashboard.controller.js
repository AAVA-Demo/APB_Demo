(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','KPIService','RefreshService',function($scope,KPIService,RefreshService){
var vm=this;
vm.kpiMetrics=[];
vm.loading=true;
vm.error=null;
vm.refresh=refresh;
function init(){
loadKPIs();
RefreshService.startAutoRefresh(loadKPIs);
$scope.$on('$destroy',function(){
RefreshService.stopAutoRefresh();
});
}
function loadKPIs(){
vm.loading=true;
vm.error=null;
KPIService.fetchKPIs().then(function(data){
vm.kpiMetrics=data;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
function refresh(){
loadKPIs();
}
init();
}]);
})();