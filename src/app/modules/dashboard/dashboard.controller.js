(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['kpiAggregationService','dataSyncFactory','$scope',function(kpiAggregationService,dataSyncFactory,$scope){
const vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cardCount:0,lastRefreshed:null};
vm.loading=true;
vm.init=function(){
dataSyncFactory.startSync(function(cards){
vm.kpis=kpiAggregationService.aggregateKPIs(cards);
vm.loading=false;
$scope.$apply();
});
};
$scope.$on('$destroy',function(){
dataSyncFactory.stopSync();
});
vm.init();
}]);
})();