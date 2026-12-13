(function(){
'use strict';
angular.module('dashboardModule').service('calculationService',[function(){
this.calculateTotalMonthlySpend=function(cards){
return cards.reduce(function(sum,card){return sum+(card.monthlySpend||0);},0);
};
this.calculateTotalCreditLimit=function(cards){
return cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
};
this.calculateTotalAvailableCredit=function(cards){
return cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0);
};
this.calculateTotalOutstanding=function(cards){
return cards.reduce(function(sum,card){return sum+(card.outstandingAmount||0);},0);
};
this.calculateUtilization=function(totalOutstanding,totalLimit){
if(totalLimit===0)return 0;
return((totalOutstanding/totalLimit)*100).toFixed(2);
};
}]);
})();