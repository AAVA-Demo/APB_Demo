(function(){
'use strict';
angular.module('creditCardApp').service('kpiService',[function(){
this.calculateCardKPIs=function(card){
if(!card)return{};
const utilization=card.creditLimit>0?((card.outstandingBalance/card.creditLimit)*100).toFixed(2):0;
return{cardId:card.cardId,availableCredit:card.availableCredit,outstandingBalance:card.outstandingBalance,utilizationRate:utilization,creditLimit:card.creditLimit};
};
}]);
})();