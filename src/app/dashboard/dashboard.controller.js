(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['CreditCardService','KpiCalculationService','$scope',function(CreditCardService,KpiCalculationService,$scope){
const vm=this;
vm.cards=[];
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.init=function(){
CreditCardService.getAllCards().then(cards=>{
vm.cards=cards;
vm.kpis=KpiCalculationService.calculateKpis(cards);
vm.loading=false;
$scope.$apply();
}).catch(err=>{
vm.error='Failed to load credit card data';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();