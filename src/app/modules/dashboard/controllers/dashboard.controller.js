(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','$interval','CreditCardService','KPIService',function($scope,$interval,CreditCardService,KPIService){
const vm=this;
vm.cards=[];
vm.kpis={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0};
vm.loading=true;
vm.error=null;
vm.loadDashboard=function(){
vm.loading=true;
vm.error=null;
CreditCardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.kpis=KPIService.calculateKPIs(cards);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.cards=CreditCardService.getMockCards();
vm.kpis=KPIService.calculateKPIs(vm.cards);
vm.loading=false;
$scope.$apply();
});
};
vm.loadDashboard();
const refreshInterval=$interval(function(){
vm.loadDashboard();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();