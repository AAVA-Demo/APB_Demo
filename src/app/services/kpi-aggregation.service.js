(function(){
'use strict';
angular.module('creditCardApp').service('KpiAggregationService',['CreditCardService','KpiCalculatorFactory','$q',function(CreditCardService,KpiCalculatorFactory,$q){
var self=this;
self.getKpiData=function(){
return CreditCardService.fetchAllCards().then(function(cards){
return KpiCalculatorFactory.calculateKpis(cards);
});
};
}]);
})();