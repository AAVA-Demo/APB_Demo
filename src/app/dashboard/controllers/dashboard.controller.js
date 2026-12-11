(function(){
'use strict';
angular.module('dashboard.module').controller('DashboardController',['$scope','$interval','DashboardService',function($scope,$interval,DashboardService){
var vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0};
vm.loading=true;
vm.error=null;
vm.loadKPIs=function(){
vm.loading=true;
vm.error=null;
DashboardService.getKPIs().then(function(data){
vm.kpis=data;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load KPI data';
vm.loading=false;
});
};
vm.loadKPIs();
var refreshInterval=$interval(function(){
vm.loadKPIs();
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();