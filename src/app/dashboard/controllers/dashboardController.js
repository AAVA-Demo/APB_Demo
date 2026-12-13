(function(){
'use strict';
angular.module('dashboardModule').controller('dashboardController',['$scope','kpiAggregationService','creditCardDataFactory',function($scope,kpiAggregationService,creditCardDataFactory){
const vm=this;
vm.kpis={};
vm.creditCards=[];
vm.loading=true;
vm.error=null;
function init(){
creditCardDataFactory.fetchCreditCards().then(function(cards){
vm.creditCards=cards;
vm.kpis=kpiAggregationService.aggregateKPIs(cards);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit card data';
vm.loading=false;
});
}
init();
}]);
})();