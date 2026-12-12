(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['KPIAggregationService','AuthFactory','$scope','$interval',function(KPIAggregationService,AuthFactory,$scope,$interval){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
var userId=AuthFactory.getUserId();
function loadKPIs(){
KPIAggregationService.getKPIs(userId).then(function(data){
vm.kpis=data;
vm.loading=false;
},function(err){
vm.error='Failed to load dashboard KPIs';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(function(){
KPIAggregationService.getKPIs(userId).then(function(data){
vm.kpis=data;
});
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();