(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['AuthService','CreditCardDataService','TransactionProcessingService','KPICalculationService','$scope','$interval','$q',function(AuthService,CreditCardDataService,TransactionProcessingService,KPICalculationService,$scope,$interval,$q){
var vm=this;
vm.kpis=null;
vm.loading=true;
vm.error=null;
var refreshInterval;
function loadKPIs(){
vm.loading=true;
vm.error=null;
AuthService.validateSession().then(function(user){
return $q.all({cards:CreditCardDataService.getAllCards(user.userId),monthlySpend:TransactionProcessingService.getMonthlySpend(user.userId)});
}).then(function(data){
vm.kpis=KPICalculationService.computeKPIs(data.cards,data.monthlySpend);
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
loadKPIs();
refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();