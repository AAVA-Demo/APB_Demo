(function(){
'use strict';
angular.module('dashboardModule').controller('dashboardController',['$scope','$interval','creditCardDataService','transactionService',function($scope,$interval,creditCardDataService,transactionService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
function loadKPIData(){
vm.loading=true;
var creditPromise=creditCardDataService.fetchCreditLimitData();
var spendPromise=transactionService.fetchSpendData();
Promise.all([creditPromise,spendPromise]).then(function(results){
var creditData=results[0];
var spendData=results[1];
var merged={monthlySpend:spendData.monthlySpend,totalCreditLimit:creditData.totalCreditLimit,availableCredit:creditData.availableCredit,outstandingAmount:spendData.outstandingAmount,lastUpdated:new Date().toISOString()};
vm.kpiData=new window.KPISummary(merged);
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load KPI data';
vm.loading=false;
$scope.$apply();
});
}
loadKPIData();
var refreshInterval=$interval(function(){
loadKPIData();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();