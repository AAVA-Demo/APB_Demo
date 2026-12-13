(function(){
'use strict';
angular.module('dashboard').controller('DashboardController',['$scope','$interval','DashboardService','AuthService',function($scope,$interval,DashboardService,AuthService){
var vm=this;
vm.kpiData={};
vm.loading=true;
vm.lastUpdated=null;
function init(){
if(!AuthService.validateSession()){
alert('Session invalid. Please login.');
return;
}
loadKpiData();
var refreshInterval=$interval(function(){
loadKpiData();
},300000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}
function loadKpiData(){
vm.loading=true;
DashboardService.getKpiData().then(function(data){
vm.kpiData=data;
vm.lastUpdated=new Date();
vm.loading=false;
},function(error){
vm.loading=false;
alert('Failed to load KPI data.');
});
}
vm.refreshData=function(){
loadKpiData();
};
init();
}]);
})();