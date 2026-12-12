(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['$scope','CreditCardService','KPICalculationFactory','AuthService',function($scope,CreditCardService,KPICalculationFactory,AuthService){
var vm=this;
vm.creditCards=[];
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.init=function(){
AuthService.validateSession().then(function(){
var userId='user123';
CreditCardService.fetchCreditCards(userId).then(function(cards){
vm.creditCards=cards;
vm.kpis=KPICalculationFactory.calculateKPIs(cards);
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
$scope.$apply();
});
},function(){
vm.error='Session invalid. Please login.';
vm.loading=false;
});
};
vm.init();
}]);
})();