(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','$interval','DashboardService',function($scope,$interval,DashboardService){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
vm.loadDashboard=function(){
vm.loading=true;
vm.error=null;
DashboardService.loadKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.loadDashboard();
var refreshInterval=$interval(function(){
DashboardService.refreshKPIs().then(function(data){
vm.kpis=data;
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