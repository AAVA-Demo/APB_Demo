(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','DataAggregationService','AuthService','$interval',function($scope,DataAggregationService,AuthService,$interval){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.lastUpdated=null;
var updateInterval=null;
function loadKPIs(){
vm.loading=true;
vm.error=null;
DataAggregationService.getKPIs().then(function(kpi){
vm.kpiData=kpi;
vm.lastUpdated=kpi.lastUpdated;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
function init(){
AuthService.verifyAuth().then(function(authData){
loadKPIs();
updateInterval=$interval(function(){
loadKPIs();
},30000);
},function(error){
vm.error='Authentication failed. Please log in.';
vm.loading=false;
});
}
$scope.$on('$destroy',function(){
if(updateInterval){
$interval.cancel(updateInterval);
}
});
init();
}]);
})();