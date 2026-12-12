(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['AggregationService','AuthService','$scope','$interval',function(AggregationService,AuthService,$scope,$interval){
var vm=this;
vm.cards=[];
vm.kpis={};
vm.loading=true;
vm.error=null;
var userId=AuthService.getUserId();
vm.loadDashboard=function(){
vm.loading=true;
vm.error=null;
AggregationService.getDashboardData(userId).then(function(data){
vm.cards=data.cards;
vm.kpis=data.kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.refresh=function(){
vm.loadDashboard();
};
vm.loadDashboard();
var refreshInterval=$interval(vm.loadDashboard,60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();