(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','cardDataService','kpiAggregationService',function($scope,cardDataService,kpiAggregationService){
const vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0};
vm.loading=true;
vm.error=null;
function init(){
cardDataService.getCards().then(function(cards){
vm.kpis=kpiAggregationService.calculateKPIs(cards);
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
init();
}]);
})();