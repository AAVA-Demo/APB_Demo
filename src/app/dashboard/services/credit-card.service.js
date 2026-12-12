(function(){
'use strict';
angular.module('creditCardDashboard').service('CreditCardService',CreditCardService);
CreditCardService.$inject=['CreditCardDataService','KpiCalculatorFactory'];
function CreditCardService(CreditCardDataService,KpiCalculatorFactory){
this.getAllCards=function(){
return CreditCardDataService.fetchCards().then(function(cards){
const kpis=KpiCalculatorFactory.calculateDashboardKpis(cards);
return{cards:cards,kpis:kpis};
});
};
}
})();