(function(){
'use strict';
angular.module('creditCardDashboard')
.controller('DashboardController',['$scope','$interval','KpiAggregationService',function($scope,$interval,KpiAggregationService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKpis(){
vm.loading=true;
KpiAggregationService.getKpis()
.then(function(data){
vm.kpis=data;
vm.loading=false;
vm.error=null;
})
.catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadKpis();
var refreshInterval=$interval(function(){
KpiAggregationService.getKpis()
.then(function(data){
vm.kpis=data;
})
.catch(function(error){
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