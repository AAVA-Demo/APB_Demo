(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['CreditCardService','KpiCalculationService','$scope',function(CreditCardService,KpiCalculationService,$scope){
const vm=this;
vm.cards=[];
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.init=function(){
CreditCardService.getPortfolio().then(function(cards){
vm.cards=cards;
vm.kpis=KpiCalculationService.calculateKpis(cards);
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load credit card portfolio. Please try again.';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();