(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',DashboardController);
DashboardController.$inject=['KPIService','$scope','$interval'];
function DashboardController(KPIService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.lastUpdated=null;
vm.refreshKPIs=refreshKPIs;
function init(){
loadKPIs();
var refreshInterval=$interval(function(){
refreshKPIs();
},300000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}
function loadKPIs(){
vm.loading=true;
vm.error=null;
KPIService.getKPISummary().then(function(data){
vm.kpis=data;
vm.lastUpdated=data.lastUpdated;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load KPI data. Please try again.';
vm.loading=false;
console.error('Dashboard KPI load error:',error);
});
}
function refreshKPIs(){
KPIService.refreshKPIs().then(function(data){
vm.kpis=data;
vm.lastUpdated=data.lastUpdated;
}).catch(function(error){
console.error('Dashboard KPI refresh error:',error);
});
}
init();
}
})();