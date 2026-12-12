(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['$scope','$interval','KpiAggregationService',function($scope,$interval,KpiAggregationService){
const vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
function loadKpis(){
KpiAggregationService.getAggregatedKpis().then(function(data){
vm.kpis=data;
vm.cards=data.cards||[];
vm.loading=false;
},function(err){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadKpis();
const refreshInterval=$interval(function(){
loadKpis();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();