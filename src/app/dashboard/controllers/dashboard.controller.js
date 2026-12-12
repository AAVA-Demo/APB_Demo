(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['KPIService','CardDataService','$scope','$interval',function(KPIService,CardDataService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.lastUpdated=null;
vm.isLoading=false;
vm.error=null;
function loadKPIs(){
vm.isLoading=true;
vm.error=null;
KPIService.getKPIs().then(function(data){
vm.kpis=data;
vm.lastUpdated=new Date();
vm.isLoading=false;
},function(error){
vm.error='Failed to load KPI data. Please try again.';
vm.isLoading=false;
});
}
loadKPIs();
var refreshInterval=$interval(function(){
KPIService.refreshKPIs().then(function(data){
vm.kpis=data;
vm.lastUpdated=new Date();
},function(error){
console.error('Auto-refresh failed:',error);
});
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();