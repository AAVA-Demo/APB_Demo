(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','creditCardService','kpiCalculationService',function($scope,creditCardService,kpiCalculationService){
const vm=this;
vm.cards=[];
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.init=function(){
creditCardService.getAllCards().then(function(cards){
vm.cards=cards;
vm.kpis=kpiCalculationService.calculateKPIs(cards);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load credit card data. Please try again.';
vm.loading=false;
$scope.$apply();
});
};
vm.refreshData=function(){
creditCardService.clearCache();
vm.loading=true;
vm.error=null;
vm.init();
};
vm.init();
}]);
})();