(function(){
'use strict';
angular.module('app.dashboard')
.controller('DashboardController',['$scope','$timeout','KpiAggregationService',function($scope,$timeout,KpiAggregationService){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
var refreshTimer;
function loadKpis(){
vm.loading=true;
vm.error=null;
KpiAggregationService.getKpis().then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
scheduleRefresh();
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
function scheduleRefresh(){
refreshTimer=$timeout(function(){
loadKpis();
},30000);
}
loadKpis();
$scope.$on('$destroy',function(){
if(refreshTimer){
$timeout.cancel(refreshTimer);
}
});
}]);
})();