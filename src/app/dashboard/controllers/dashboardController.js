(function(){
'use strict';
angular.module('dashboard').controller('dashboardController',['$scope','$interval','kpiAggregationService','dataSyncService',function($scope,$interval,kpiAggregationService,dataSyncService){
const vm=this;
$scope.kpiData=null;
$scope.loading=true;
$scope.error=null;
const userId='user123';
function loadKPIData(){
$scope.loading=true;
kpiAggregationService.getKPISummary(userId).then(function(data){
$scope.kpiData=data;
$scope.loading=false;
$scope.error=null;
},function(error){
$scope.error='Failed to load dashboard data. Please try again.';
$scope.loading=false;
});
}
loadKPIData();
const refreshInterval=dataSyncService.startPolling(function(){
kpiAggregationService.getKPISummary(userId).then(function(data){
$scope.kpiData=data;
});
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){$interval.cancel(refreshInterval);}
});
}]);
})();