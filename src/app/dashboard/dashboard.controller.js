(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['$scope','$interval','KPIService','AuthService',function($scope,$interval,KPIService,AuthService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
var userId=AuthService.getUserId();
function loadKPIData(){
vm.loading=true;
KPIService.getKPIData(userId).then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadKPIData();
var refreshInterval=$interval(function(){
KPIService.getKPIData(userId).then(function(data){
vm.kpiData=data;
});
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();