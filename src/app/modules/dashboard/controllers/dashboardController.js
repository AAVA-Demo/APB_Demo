(function(){
'use strict';
angular.module('dashboard').controller('DashboardController',['$scope','$interval','kpiService','authFactory',DashboardController]);
function DashboardController($scope,$interval,kpiService,authFactory){
var vm=this;
vm.dashboardKPI=null;
vm.loading=true;
vm.error=null;
vm.refreshInterval=null;
vm.init=function(){
if(!authFactory.isAuthenticated()){
vm.error='Please log in to view dashboard';
vm.loading=false;
return;
}
vm.loadKPIs();
vm.refreshInterval=$interval(function(){
vm.loadKPIs();
},60000);
};
vm.loadKPIs=function(){
vm.loading=true;
vm.error=null;
kpiService.getDashboardKPIs().then(function(data){
vm.dashboardKPI=data;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard KPIs: '+(err.message||'Unknown error');
vm.loading=false;
});
};
$scope.$on('$destroy',function(){
if(vm.refreshInterval){
$interval.cancel(vm.refreshInterval);
}
});
vm.init();
}
})();