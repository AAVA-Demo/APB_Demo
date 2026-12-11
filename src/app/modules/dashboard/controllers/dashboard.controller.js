(function(){
'use strict';
angular.module('dashboard').controller('DashboardController',['$scope','$interval','DashboardService',function($scope,$interval,DashboardService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.userId='user123';
vm.init=function(){
vm.loadKPIData();
var refreshInterval=$interval(function(){
vm.refreshData();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
};
vm.loadKPIData=function(){
vm.loading=true;
vm.error=null;
DashboardService.getKPIData(vm.userId).then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
vm.refreshData=function(){
DashboardService.refreshKPIData(vm.userId).then(function(data){
vm.kpiData=data;
},function(error){
console.error('Refresh failed:',error);
});
};
vm.init();
}]);
})();