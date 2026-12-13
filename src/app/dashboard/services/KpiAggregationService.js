(function(){
'use strict';
angular.module('app.dashboard')
.service('KpiAggregationService',['CreditCardDataService','KpiCalculatorService','$q',function(CreditCardDataService,KpiCalculatorService,$q){
var vm=this;
vm.getKpis=function(){
return CreditCardDataService.fetchAllCards().then(function(cards){
return KpiCalculatorService.calculateKpis(cards);
});
};
}]);
})();