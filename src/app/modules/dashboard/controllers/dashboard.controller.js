(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['$scope','KpiCalculationService','CreditCardDataFactory'];
function DashboardController($scope,KpiCalculationService,CreditCardDataFactory){
var vm=this;
vm.kpis={};
vm.isLoading=true;
vm.errorMessage='';
vm.init=init;
function init(){
vm.isLoading=true;
CreditCardDataFactory.getAllCards().then(function(cards){
vm.kpis=KpiCalculationService.calculateKpis(cards);
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load credit card data. Please try again.';
vm.isLoading=false;
});
}
vm.init();
}
})();