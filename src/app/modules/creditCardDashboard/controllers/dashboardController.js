(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','CreditCardService','DataAggregatorFactory',function($scope,CreditCardService,DataAggregatorFactory){
const vm=this;
vm.cards=[];
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.init=function(){
CreditCardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.kpis=DataAggregatorFactory.computeKPIs(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load credit card data. Please try again.';
vm.loading=false;
});
};
vm.retry=function(){
vm.loading=true;
vm.error=null;
CreditCardService.clearCache();
vm.init();
};
vm.init();
}]);
})();