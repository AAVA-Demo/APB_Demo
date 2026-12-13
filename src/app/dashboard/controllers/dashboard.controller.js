(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','KPIManagementService','RealTimeSyncService',function($scope,KPIManagementService,RealTimeSyncService){
var vm=this;
vm.kpis=null;
vm.isLoading=true;
vm.errorMessage='';
vm.loadKPIs=function(){
KPIManagementService.loadKPIs().then(function(kpis){
vm.kpis=kpis;
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load dashboard KPIs. Please try again.';
vm.isLoading=false;
});
};
vm.init=function(){
vm.loadKPIs();
RealTimeSyncService.startSync(function(){
KPIManagementService.loadKPIs().then(function(kpis){
vm.kpis=kpis;
});
},30000);
};
$scope.$on('$destroy',function(){
RealTimeSyncService.stopSync();
});
vm.init();
}]);
})();