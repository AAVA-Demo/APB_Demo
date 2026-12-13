(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['DashboardService','$scope','$interval'];
function DashboardController(DashboardService,$scope,$interval){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.loadDashboard=function(){
vm.loading=true;
vm.error=null;
DashboardService.loadDashboard().then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.refresh=function(){
DashboardService.clearCache();
vm.loadDashboard();
};
vm.loadDashboard();
var refreshInterval=$interval(vm.loadDashboard,300000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}
})();