(function(){
'use strict';
angular.module('creditCardApp')
.factory('KpiAggregationFactory',[function(){
return{
calculateKpis:function(cardData){
const now=new Date();
const currentMonth=now.getMonth();
const currentYear=now.getFullYear();
let monthlySpend=0;
let totalCreditLimit=0;
let totalAvailableCredit=0;
let totalOutstanding=0;
if(cardData.cards){
cardData.cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstanding+=card.outstandingAmount||0;
});
}
if(cardData.transactions){
cardData.transactions.forEach(function(txn){
const txnDate=new Date(txn.date);
if(txnDate.getMonth()===currentMonth&&txnDate.getFullYear()===currentYear){
monthlySpend+=txn.amount||0;
}
});
}
const utilizationRate=totalCreditLimit>0?((totalOutstanding/totalCreditLimit)*100).toFixed(2):0;
return{
monthlySpend:monthlySpend.toFixed(2),
totalCreditLimit:totalCreditLimit.toFixed(2),
totalAvailableCredit:totalAvailableCredit.toFixed(2),
totalOutstanding:totalOutstanding.toFixed(2),
utilizationRate:utilizationRate,
lastRefreshed:new Date()
};
}
};
}]);
})();