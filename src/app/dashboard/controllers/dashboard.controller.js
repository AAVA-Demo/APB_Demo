(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','DashboardService',function($scope,$interval,DashboardService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
vm.error=null;
DashboardService.getKPIs().then(function(data){
vm.kpiData=data;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(function(){
DashboardService.getKPIs().then(function(data){
vm.kpiData=data;
});
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();