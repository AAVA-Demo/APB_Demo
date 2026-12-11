(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','DashboardService','AuthFactory','$interval',function($scope,DashboardService,AuthFactory,$interval){
const vm=this;
vm.loading=true;
vm.error=null;
vm.kpis=null;
function loadKPIs(){
if(!AuthFactory.isAuthenticated()){
vm.error='User not authenticated';
vm.loading=false;
return;
}
DashboardService.getKPIs().then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadKPIs();
const refreshInterval=$interval(function(){
DashboardService.getKPIs().then(function(kpis){
vm.kpis=kpis;
});
},60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();