(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','CreditCardDataService','KpiAggregatorFactory',function($scope,CreditCardDataService,KpiAggregatorFactory){
var vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0};
vm.loading=true;
vm.error=null;
vm.loadDashboard=function(){
vm.loading=true;
vm.error=null;
CreditCardDataService.getAllCards().then(function(cards){
vm.kpis=KpiAggregatorFactory.calculateKpis(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
vm.refresh=function(){
vm.loadDashboard();
};
vm.loadDashboard();
}]);
})();