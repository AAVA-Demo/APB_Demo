(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','CreditCardService','TransactionService','DataRefreshService','$q',function($scope,CreditCardService,TransactionService,DataRefreshService,$q){
var vm=this;
vm.kpiData={};
vm.loading=true;
vm.init=function(){
vm.loadKPIData();
DataRefreshService.startAutoRefresh(vm.loadKPIData);
};
vm.loadKPIData=function(){
vm.loading=true;
$q.all([CreditCardService.getAllCards(),TransactionService.getMonthlySpend()]).then(function(results){
var cards=results[0];
var monthlySpend=results[1];
vm.kpiData={
monthlySpend:monthlySpend,
totalCreditLimit:CreditCardService.getTotalCreditLimit(cards),
totalAvailableCredit:CreditCardService.getTotalAvailableCredit(cards),
totalOutstanding:CreditCardService.getTotalOutstanding(cards),
lastUpdated:new Date()
};
vm.loading=false;
});
};
$scope.$on('$destroy',function(){
DataRefreshService.stopAutoRefresh();
});
vm.init();
}]);
})();