(function(){
'use strict';
angular.module('dashboardModule').controller('dashboardController',['$scope','$interval','kpiAggregationService','creditCardDataService',function($scope,$interval,kpiAggregationService,creditCardDataService){
var vm=this;
vm.dashboardData={};
vm.loading=true;
vm.error=null;
var refreshInterval;
function loadKPIs(){
kpiAggregationService.getKPIs().then(function(kpis){
vm.dashboardData.kpis=kpis;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
function startAutoRefresh(){
refreshInterval=$interval(function(){
creditCardDataService.clearCache();
loadKPIs();
},30000);
}
function init(){
loadKPIs();
startAutoRefresh();
}
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
init();
}]);
})();