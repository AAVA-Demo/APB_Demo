(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardKPIController',['KPIAggregationService','KPIService','AuthService','$scope','$interval',function(KPIAggregationService,KPIService,AuthService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.lastRefreshed=null;
function loadKPIs(){
vm.loading=true;
var user=AuthService.getCurrentUser();
KPIAggregationService.fetchKPIs(user.userId).then(function(data){
vm.kpis=data;
vm.lastRefreshed=new Date();
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard KPIs';
vm.loading=false;
});
}
vm.refresh=function(){
loadKPIs();
};
loadKPIs();
var refreshInterval=$interval(function(){
loadKPIs();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();