(function(){
'use strict';
angular.module('creditCardApp')
.controller('dashboardController',['$scope','dashboardService','kpiCalculator',function($scope,dashboardService,kpiCalculator){
var vm=this;
vm.loading=true;
vm.error=null;
vm.kpiData={};
vm.init=function(){
dashboardService.getKPIs().then(function(data){
vm.kpiData=kpiCalculator.calculateAggregates(data);
vm.kpiData.creditUtilization=kpiCalculator.calculateCreditUtilization(vm.kpiData.availableCredit,vm.kpiData.totalCreditLimit);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error=error.message||'Failed to load dashboard data';
vm.loading=false;
$scope.$apply();
});
};
vm.refresh=function(){
vm.loading=true;
vm.error=null;
dashboardService.refreshKPIs().then(function(data){
vm.kpiData=kpiCalculator.calculateAggregates(data);
vm.kpiData.creditUtilization=kpiCalculator.calculateCreditUtilization(vm.kpiData.availableCredit,vm.kpiData.totalCreditLimit);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error=error.message||'Failed to refresh dashboard';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();