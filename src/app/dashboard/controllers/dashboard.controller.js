(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['$scope','$interval','KPIAggregationService','AuthService',function($scope,$interval,KPIAggregationService,AuthService){
const vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
if(!AuthService.isAuthenticated()){
vm.error='Not authenticated. Please log in.';
vm.loading=false;
return;
}
const loadKPIData=function(){
vm.loading=true;
KPIAggregationService.getKPIData().then(function(data){
vm.kpiData=data;
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load KPI data.';
vm.loading=false;
$scope.$apply();
});
};
loadKPIData();
const refreshInterval=$interval(loadKPIData,60000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();